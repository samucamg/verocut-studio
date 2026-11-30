import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { float32ToWavBlob, getGroqApiKey, hasGroqApiKey, setGroqApiKey, transcribeWithGroq } from "./groq-transcription";

const RATE = 16000;

function okResponse(segments: { start: number; end: number; text: string }[], text = segments.map(s => s.text).join(" ")) {
  return new Response(JSON.stringify({ text, segments }), { status: 200, headers: { "Content-Type": "application/json" } });
}

describe("groq-transcription", () => {
  beforeEach(() => {
    localStorage.clear();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("guarda e limpa a chave só no navegador", () => {
    expect(hasGroqApiKey()).toBe(false);
    setGroqApiKey("  gsk_test_key  ");
    expect(getGroqApiKey()).toBe("gsk_test_key");
    setGroqApiKey("");
    expect(hasGroqApiKey()).toBe(false);
  });

  it("gera WAV PCM 16-bit mono com o tamanho correto", async () => {
    const blob = float32ToWavBlob(new Float32Array(RATE));
    expect(blob.size).toBe(44 + RATE * 2);
    // jsdom's Blob has no arrayBuffer(); read it through FileReader instead.
    const buffer = await new Promise<ArrayBuffer>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as ArrayBuffer);
      reader.onerror = () => reject(reader.error);
      reader.readAsArrayBuffer(blob.slice(0, 12));
    });
    const header = new Uint8Array(buffer);
    expect(String.fromCharCode(...header.slice(0, 4))).toBe("RIFF");
    expect(String.fromCharCode(...header.slice(8, 12))).toBe("WAVE");
  });

  it("falha com mensagem clara quando não há chave", async () => {
    await expect(transcribeWithGroq(new Float32Array(RATE), "pt")).rejects.toThrow(/Groq API key/);
  });

  it("não chama a API para áudio quase vazio", async () => {
    setGroqApiKey("gsk_test");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const result = await transcribeWithGroq(new Float32Array(100), "pt");
    expect(result.chunks).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("envia a chave do usuário, o idioma e o modelo turbo", async () => {
    setGroqApiKey("gsk_user");
    const fetchMock = vi.fn().mockResolvedValue(okResponse([{ start: 0, end: 1.5, text: " Olá mundo " }]));
    vi.stubGlobal("fetch", fetchMock);
    const result = await transcribeWithGroq(new Float32Array(RATE * 2), "pt");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.groq.com/openai/v1/audio/transcriptions");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer gsk_user");
    const form = init.body as FormData;
    expect(form.get("model")).toBe("whisper-large-v3-turbo");
    expect(form.get("language")).toBe("pt");
    expect(form.get("response_format")).toBe("verbose_json");
    expect(result.chunks).toEqual([{ text: "Olá mundo", timestamp: [0, 1.5] }]);
  });

  it("divide áudio longo em janelas de 10 min e soma o deslocamento de tempo", async () => {
    setGroqApiKey("gsk_user");
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(okResponse([{ start: 1, end: 2, text: "primeira" }]))
      .mockResolvedValueOnce(okResponse([{ start: 3, end: 4, text: "segunda" }]));
    vi.stubGlobal("fetch", fetchMock);
    const progress: number[] = [];
    const result = await transcribeWithGroq(new Float32Array(RATE * 700), "pt", p => progress.push(p));
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(result.chunks).toEqual([
      { text: "primeira", timestamp: [1, 2] },
      { text: "segunda", timestamp: [603, 604] },
    ]);
    expect(progress).toEqual([0.5, 1]);
  });

  it("pula a última janela se ela for minúscula (evita HTTP 400)", async () => {
    setGroqApiKey("gsk_user");
    const fetchMock = vi.fn().mockResolvedValue(okResponse([{ start: 0, end: 1, text: "ok" }]));
    vi.stubGlobal("fetch", fetchMock);
    await transcribeWithGroq(new Float32Array(RATE * 600 + 50), "pt");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("traduz 401 e 429 em mensagens úteis", async () => {
    setGroqApiKey("gsk_user");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 401 })));
    await expect(transcribeWithGroq(new Float32Array(RATE), "pt")).rejects.toThrow(/401/);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 429 })));
    await expect(transcribeWithGroq(new Float32Array(RATE), "pt")).rejects.toThrow(/429/);
  });
});
