import { afterEach, describe, expect, it, vi } from "vitest";
import { encoderInitialises } from "./encoder-probe";

type Module = Parameters<typeof encoderInitialises>[0];
const options = { codec: "avc", bitrate: 12_000_000, hardwareAcceleration: "prefer-hardware" } as Parameters<typeof encoderInitialises>[1];

function fakeModule(add: () => Promise<void>) {
  const cancel = vi.fn(async () => undefined);
  const module = {
    Output: class { state = "pending"; addVideoTrack() {} async start() { this.state = "started"; } async finalize() { this.state = "finalized"; } cancel = cancel; },
    BufferTarget: class {}, MkvOutputFormat: class {},
    VideoSampleSource: class { add = add; },
    VideoSample: class { close() {} },
  } as unknown as Module;
  return { module, cancel };
}
function stubWebCodecs() {
  vi.stubGlobal("VideoEncoder", class {});
  vi.stubGlobal("VideoFrame", class {});
  vi.stubGlobal("OffscreenCanvas", class { getContext() { return null; } });
}

describe("encoderInitialises", () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

  it("accepts an encoder that encodes the probe frames", async () => {
    stubWebCodecs();
    const add = vi.fn(async () => undefined);
    const { module, cancel } = fakeModule(add);
    expect(await encoderInitialises(module, options, 1920, 1080, 30)).toBe(true);
    expect(add).toHaveBeenCalledTimes(5);
    expect(cancel).not.toHaveBeenCalled();
  });

  it("rejects a config the driver reports as supported but cannot start", async () => {
    stubWebCodecs();
    const { module, cancel } = fakeModule(async () => { throw new Error("Encoder initialization error."); });
    expect(await encoderInitialises(module, options, 1920, 1080, 30)).toBe(false);
    expect(cancel).toHaveBeenCalledTimes(1);
  });

  it("rejects an encoder that hangs", async () => {
    vi.useFakeTimers();
    stubWebCodecs();
    const { module } = fakeModule(() => new Promise(() => undefined));
    const result = encoderInitialises(module, options, 1920, 1080, 30);
    await vi.advanceTimersByTimeAsync(8000);
    expect(await result).toBe(false);
  });

  it("does not probe without WebCodecs", async () => {
    vi.stubGlobal("VideoEncoder", undefined);
    expect(await encoderInitialises({} as Module, options, 1920, 1080, 30)).toBe(true);
  });
});
