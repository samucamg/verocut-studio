/**
 * Real initialisation check for a video encoder.
 *
 * Some Windows GPU drivers (seen on AMD GCN 4, Chrome 158) answer `isConfigSupported` with true for
 * hardware H.264 at certain rate-control settings and then fail with "Encoder initialization error."
 * as soon as frames arrive. Encoding a handful of throwaway frames with the same options is the only
 * reliable way to find out before the export is committed to that encoder.
 */
type MediaBunnyModule = typeof import("mediabunny");
type VideoSourceOptions = ConstructorParameters<MediaBunnyModule["VideoSampleSource"]>[0];

const PROBE_FRAMES = 5;
const PROBE_TIMEOUT_MS = 8000;

export async function encoderInitialises(
  mediabunny: MediaBunnyModule,
  options: VideoSourceOptions,
  width: number,
  height: number,
  frameRate: number,
): Promise<boolean> {
  // No WebCodecs/canvas here (tests, exotic runtimes): keep the previous behaviour.
  if (typeof VideoEncoder === "undefined" || typeof VideoFrame === "undefined" || typeof OffscreenCanvas === "undefined") return true;
  const { Output, BufferTarget, MkvOutputFormat, VideoSampleSource, VideoSample } = mediabunny;
  if (!Output || !BufferTarget || !MkvOutputFormat || !VideoSampleSource || !VideoSample) return true;

  const output = new Output({ format: new MkvOutputFormat(), target: new BufferTarget() });
  const source = new VideoSampleSource(options);
  output.addVideoTrack(source);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let activeSample: { close(): void } | null = null;
  const attempt = (async () => {
    await output.start();
    const canvas = new OffscreenCanvas(width, height);
    const context = canvas.getContext("2d", { alpha: false });
    for (let index = 0; index < PROBE_FRAMES; index++) {
      if (context) {
        context.fillStyle = `hsl(${index * 60} 80% 50%)`;
        context.fillRect(0, 0, width, height);
      }
      const sample = new VideoSample(canvas, { timestamp: index / frameRate, duration: 1 / frameRate });
      activeSample = sample;
      try {
        await source.add(sample);
      } finally {
        // After a timeout the outer cleanup has already closed this sample.
        if (activeSample === sample) {
          activeSample = null;
          sample.close();
        }
      }
    }
    await output.finalize();
    return true;
  })();
  // A late rejection after the timeout must not surface as an unhandled rejection.
  attempt.catch(() => undefined);
  try {
    return await Promise.race([
      attempt,
      new Promise<boolean>((resolve) => { timer = setTimeout(() => resolve(false), PROBE_TIMEOUT_MS); }),
    ]);
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
    const pending = activeSample as { close(): void } | null;
    activeSample = null;
    pending?.close();
    if (output.state !== "finalized") await output.cancel().catch(() => undefined);
  }
}

/** The same check for a raw WebCodecs config (smart render drives VideoEncoder directly). */
export async function encoderConfigInitialises(config: VideoEncoderConfig): Promise<boolean> {
  if (typeof VideoEncoder === "undefined" || typeof VideoFrame === "undefined" || typeof OffscreenCanvas === "undefined") return true;
  let encoder: VideoEncoder | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await new Promise<boolean>((resolve, reject) => {
      timer = setTimeout(() => resolve(false), PROBE_TIMEOUT_MS);
      const opened = new VideoEncoder({ output: () => undefined, error: () => resolve(false) });
      encoder = opened;
      opened.configure(config);
      const canvas = new OffscreenCanvas(config.width, config.height);
      canvas.getContext("2d", { alpha: false })?.fillRect(0, 0, config.width, config.height);
      const step = 1e6 / (config.framerate ?? 30);
      for (let index = 0; index < PROBE_FRAMES; index++) {
        const frame = new VideoFrame(canvas, { timestamp: Math.round(index * step), duration: Math.round(step) });
        try {
          opened.encode(frame, { keyFrame: index === 0 });
        } finally {
          frame.close();
        }
      }
      opened.flush().then(() => resolve(true), reject);
    });
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
    const opened = encoder as VideoEncoder | null;
    if (opened && opened.state !== "closed") opened.close();
  }
}
