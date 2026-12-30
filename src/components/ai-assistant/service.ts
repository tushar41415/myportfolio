import { GEMINI_API_KEY, model, limits } from "@/config/gemini.config";
import { instruction } from "@/data/portfolioKnowledge";
export type Turn = {
  question: string;
  answer: string;
  time: number;
  state: "pending" | "live" | "faq" | "stopped" | "error";
  notice?: string;
};
export async function generate(
  turns: Turn[],
  signal: AbortSignal,
  append: (s: string) => void,
) {
  const { GoogleGenAI, ThinkingLevel } = await import("@google/genai");
  if (signal.aborted) return;
  const client = new GoogleGenAI({
    apiKey: GEMINI_API_KEY,
    httpOptions: { retryOptions: { attempts: 1 } },
  });
  const contents = turns.flatMap((t) => [
    { role: "user", parts: [{ text: t.question }] },
    ...(t.answer ? [{ role: "model", parts: [{ text: t.answer }] }] : []),
  ]);
  const request = {
    model,
    contents,
    config: {
      abortSignal: signal,
      systemInstruction: instruction,
      maxOutputTokens: limits.output,
      thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
    },
  };
  let received = false;
  if (
    typeof ReadableStream === "undefined" ||
    typeof TextDecoderStream === "undefined"
  ) {
    const response = await client.models.generateContent(request);
    if (!response.text?.trim()) throw Error();
    append(response.text);
    return;
  }
  const stream = await client.models.generateContentStream(request);
  for await (const chunk of stream) {
    if (signal.aborted) return;
    const text = chunk.text;
    if (text) {
      append(text);
      received ||= !!text.trim();
    }
    const reason = chunk.candidates?.[0]?.finishReason;
    if (reason && reason !== "STOP") throw Error();
  }
  if (!received) throw Error();
}
export function issue(error: unknown) {
  const status = (error as { status?: number })?.status;
  if (status === 429)
    return "Gemini’s request limit was reached. Try again later.";
  if ([400, 401, 403, 404].includes(status))
    return "Live AI is unavailable. You can still explore the portfolio.";
  return "The live reply was interrupted. Check your connection or retry.";
}
