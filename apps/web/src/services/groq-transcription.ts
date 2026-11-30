/**
 * Groq cloud transcription (Whisper large v3 turbo) with the user's own free API key.
 *
 * - The key is stored only in this browser (localStorage). It is never bundled, never sent to
 *   any server other than api.groq.com.
 * - Audio is sent as 16 kHz mono WAV in windows of up to 10 minutes (Groq free tier accepts files
 *   up to 25 MB; 10 min of 16-bit 16 kHz mono is about 19 MB).
 */

export const GROQ_KEY_URL = "https://console.groq.com/keys";
export const GROQ_TRANSCRIPTION_MODEL = "whisper-large-v3-turbo";
const GROQ_STORAGE_KEY = "verocut.groqApiKey";
const SAMPLE_RATE = 16000;
const WINDOW_SECONDS = 600;
/** Groq rejects near-empty audio with HTTP 400; skip windows shorter than 100 ms. */
const MIN_SAMPLES = Math.floor(SAMPLE_RATE * 0.1);

export interface GroqChunk {
  text: string;
  timestamp: [number, number];
}

interface GroqSegment {
  start: number;
  end: number;
  text: string;
}

interface GroqVerboseResponse {
  text?: string;
  segments?: GroqSegment[];
}

export function getGroqApiKey(): string {
  try {
    return localStorage.getItem(GROQ_STORAGE_KEY)?.trim() ?? "";
  } catch {
    return "";
  }
}

export function setGroqApiKey(key: string): void {
  try {
    const value = key.trim();
    if (value) localStorage.setItem(GROQ_STORAGE_KEY, value);
    else localStorage.removeItem(GROQ_STORAGE_KEY);
  } catch {
    // Storage blocked (private mode): the key simply is not remembered.
  }
}

export function hasGroqApiKey(): boolean {
  return getGroqApiKey().length > 0;
}

function writeString(view: DataView, offset: number, value: string): void {
  for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i));
}

/** 16-bit PCM mono WAV from Float32 samples. */
export function float32ToWavBlob(samples: Float32Array, sampleRate = SAMPLE_RATE): Blob {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  writeString(view, 0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(view, 8, "WAVE");
  writeString(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, "data");
  view.setUint32(40, samples.length * 2, true);
  let offset = 44;
  for (let i = 0; i < samples.length; i++, offset += 2) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return new Blob([view], { type: "audio/wav" });
}

async function transcribeWindow(
  samples: Float32Array,
  language: string,
  key: string,
  signal?: AbortSignal,
): Promise<GroqVerboseResponse> {
  const form = new FormData();
  form.append("file", float32ToWavBlob(samples), "audio.wav");
  form.append("model", GROQ_TRANSCRIPTION_MODEL);
  form.append("response_format", "verbose_json");
  form.append("temperature", "0");
  if (language && language !== "auto") form.append("language", language);
  const response = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}` },
    body: form,
    signal,
  });
  if (!response.ok) {
    const data = (await response.json().catch(() => ({}))) as { error?: { message?: string } };
    if (response.status === 401) throw new Error("Groq key rejected (401). Check the key in the caption model settings.");
    if (response.status === 429) throw new Error("Groq free limit reached (429). Wait a minute or use a local model.");
    throw new Error(data.error?.message || `Groq transcription failed (${response.status}).`);
  }
  return (await response.json()) as GroqVerboseResponse;
}

/**
 * Transcribes 16 kHz mono samples and returns chunks in the same shape as the local Whisper
 * worker ({ text, timestamp: [start, end] } in seconds, relative to the start of `samples`).
 */
export async function transcribeWithGroq(
  samples: Float32Array,
  language: string,
  onProgress?: (fraction: number) => void,
  signal?: AbortSignal,
): Promise<{ text: string; chunks: GroqChunk[] }> {
  const key = getGroqApiKey();
  if (!key) throw new Error("Add your free Groq API key first (console.groq.com/keys).");
  if (samples.length < MIN_SAMPLES) return { text: "", chunks: [] };
  const windowSize = WINDOW_SECONDS * SAMPLE_RATE;
  const windows = Math.ceil(samples.length / windowSize);
  const chunks: GroqChunk[] = [];
  const texts: string[] = [];
  for (let index = 0; index < windows; index++) {
    const begin = index * windowSize;
    const part = samples.subarray(begin, Math.min(samples.length, begin + windowSize));
    if (part.length < MIN_SAMPLES) {
      onProgress?.((index + 1) / windows);
      continue;
    }
    const offset = begin / SAMPLE_RATE;
    const result = await transcribeWindow(part, language, key, signal);
    if (result.text?.trim()) texts.push(result.text.trim());
    for (const segment of result.segments ?? []) {
      const text = segment.text?.trim();
      if (!text) continue;
      chunks.push({ text, timestamp: [offset + Math.max(0, segment.start ?? 0), offset + Math.max(0, segment.end ?? 0)] });
    }
    onProgress?.((index + 1) / windows);
  }
  return { text: texts.join(" "), chunks };
}
