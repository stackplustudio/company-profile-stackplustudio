export async function sendChat(message: string, signal?: AbortSignal): Promise<string> {
  const api = process.env.NEXT_PUBLIC_AI_API_URL;
  if (!api) throw new Error("Chat is not configured");
  const response = await fetch(`${api.replace(/\/$/, "")}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
    signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(20_000)]) : AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error("Chat is unavailable");
  const data: unknown = await response.json();
  if (!data || typeof data !== "object" || !("answer" in data) || typeof data.answer !== "string" || !data.answer.trim()) throw new Error("Invalid chat response");
  return data.answer;
}
