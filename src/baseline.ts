import "dotenv/config";

// The "without memory" side of the demo: a normal LLM with no access to the deal history.
// It uses Groq's free tier (OpenAI-compatible API). Set GROQ_API_KEY in .env.
const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";

const SYSTEM =
  "You are a generic AI sales assistant with NO memory and NO access to the customer's CRM, call notes or " +
  "history. Answer the rep's question using general sales best practices only. Never invent customer names, " +
  "numbers, dates or events. If the question needs deal-specific facts you do not have, say so in one sentence, " +
  "then give useful generic advice. Keep it under 200 words. Use short markdown sections.";

export async function askWithoutMemory(question: string): Promise<string> {
  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return "[The no-memory baseline needs a free Groq key. Add GROQ_API_KEY to .env (get one at console.groq.com), then restart.]";
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.3,
        max_tokens: 700,
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: question },
        ],
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      const detail = (await res.text()).slice(0, 200);
      return `[Groq returned ${res.status}. Check GROQ_API_KEY and GROQ_MODEL. ${detail}]`;
    }
    const data: any = await res.json();
    return data?.choices?.[0]?.message?.content?.trim() || "[Groq returned an empty answer.]";
  } catch (e: any) {
    return `[Could not reach Groq: ${e?.name === "AbortError" ? "request timed out" : e?.message ?? e}]`;
  } finally {
    clearTimeout(timer);
  }
}
