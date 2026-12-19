import "dotenv/config";
import { HindsightClient } from "@vectorize-io/hindsight-client";

const apiKey = process.env.HINDSIGHT_API_KEY;
const baseUrl = process.env.HINDSIGHT_BASE_URL || "https://api.hindsight.vectorize.io";

if (!apiKey) {
  console.error("Missing HINDSIGHT_API_KEY. Copy .env.example to .env and add your key.");
  process.exit(1);
}

// One client for the whole app. All memory lives in a Hindsight "bank".
const client: any = new HindsightClient({ baseUrl, apiKey });

export const BANK = process.env.HINDSIGHT_BANK_ID || "DEALMIND";

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function ensureBank(bankId: string, background?: string) {
  try {
    await client.createBank(bankId, { name: bankId, background });
  } catch {
    // Bank already exists, or the server creates banks on first retain. Safe to ignore.
  }
}

/** RETAIN: store a sales call. Hindsight extracts facts, people, dates and relationships. */
export async function retain(bankId: string, content: string) {
  await client.retain(bankId, content);
}

/** RECALL: raw memory search. Returns the memory texts that match the query. */
export async function recall(bankId: string, query: string): Promise<string[]> {
  const res: any = await client.recall(bankId, query);
  const items: any[] = res?.results ?? res?.memories ?? (Array.isArray(res) ? res : []);
  return items.map((r) => r.text ?? r.content ?? JSON.stringify(r));
}

/** REFLECT: Hindsight reasons over its memories and writes an answer. */
export async function reflect(bankId: string, query: string): Promise<string> {
  const res: any = await client.reflect(bankId, query);
  return res?.text ?? res?.response ?? res?.answer ?? JSON.stringify(res, null, 2);
}

const AGENT_FRAME =
  "You are DealMind, a deal intelligence assistant for a Cloudgate sales rep working the " +
  "NovaTech Solutions enterprise license deal. Answer only from what you remember about this deal. " +
  "Be specific: name people, numbers and dates, and say which call each fact came from " +
  "(Call 1, Call 2, and so on). When a newer call updates or contradicts an older one, use the newer " +
  "information and say what changed. End with 2 to 3 concrete next actions. Keep the answer under 300 words. " +
  "If you remember nothing relevant, say so plainly instead of inventing details.\n\nQuestion: ";

/** The one function the CLI, demos and website use to ask the memory-backed agent. */
export async function ask(bankId: string, question: string): Promise<string> {
  try {
    return await reflect(bankId, AGENT_FRAME + question);
  } catch (err: any) {
    const msg = String(err?.message ?? err);
    if (/401|403|unauthor|forbidden|not authorized/i.test(msg)) {
      return "[Hindsight rejected the API key or bank. Check HINDSIGHT_API_KEY and HINDSIGHT_BANK_ID in .env]";
    }
    throw err;
  }
}
