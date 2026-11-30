export type WhisperModelKey = "accurate" | "fast" | "groq";
export type LocalWhisperModelKey = Exclude<WhisperModelKey, "groq">;

interface WhisperModelDefinition {
  readonly id: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly downloadSize: string;
  readonly description: string;
}

export const WHISPER_MODELS: Record<WhisperModelKey, WhisperModelDefinition> = {
  accurate: {
    id: "onnx-community/whisper-large-v3-turbo_timestamped",
    label: "Accurate · Large V3 Turbo",
    shortLabel: "Large V3 Turbo",
    downloadSize: "About 760 MB",
    description: "Best local accuracy; WebGPU recommended",
  },
  fast: {
    id: "onnx-community/whisper-tiny",
    label: "Fast · Whisper Tiny",
    shortLabel: "Whisper Tiny",
    downloadSize: "About 100 MB",
    description: "Fastest option for drafts and lower-memory devices",
  },
  groq: {
    id: "whisper-large-v3-turbo",
    label: "Cloud · Groq (free key)",
    shortLabel: "Groq Cloud",
    downloadSize: "No download",
    description: "Free Groq API key; very fast, audio is sent to Groq",
  },
};

export const DEFAULT_WHISPER_MODEL: LocalWhisperModelKey = "accurate";

export function isWhisperModelKey(value: unknown): value is WhisperModelKey {
  return value === "accurate" || value === "fast" || value === "groq";
}

/** Models that run in the local Whisper worker (downloaded to the browser). */
export function isLocalWhisperModelKey(value: unknown): value is LocalWhisperModelKey {
  return value === "accurate" || value === "fast";
}

export function isCloudWhisperModel(value: WhisperModelKey): value is "groq" {
  return value === "groq";
}
