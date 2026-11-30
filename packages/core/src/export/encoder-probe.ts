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
  const attempt = (async () => {
    await output.start();
    const canvas = new OffscreenCanvas(width, height);
    const context = canvas.getContext("2d");
    for (let index = 0; index < PROBE_FRAMES; index++) {
      if (context) {
        context.fillStyle = `hsl(${index * 60} 80% 50%)`;
        context.fillRect(0, 0, width, height);
      }
      const sample = new VideoSample(canvas, { timestamp: index / frameRate, duration: 1 / frameRate });
      try {
        await source.add(sample);
      } finally {
        sample.close();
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
    if (output.state !== "finalized") await output.cancel().catch(() => undefined);
  }
}
