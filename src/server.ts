import "dotenv/config";
import * as http from "http";
import * as fs from "fs";
import * as path from "path";
import { exec } from "child_process";
import { BANK, ask, recall, retain } from "./hindsight";
import { askWithoutMemory } from "./baseline";
import { CALLS, DEAL, STAKEHOLDERS, KEY_FACTS } from "./data";
import { SHORTCUTS, expand } from "./prompts";

// The browser never sees the Hindsight or Groq keys. It talks to this small server.
const PUBLIC_DIR = path.join(__dirname, "..", "public");
const LOG_FILE = path.join(__dirname, "..", "logged-calls.json");

interface CallRecord {
  n: number;
  title: string;
  date: string;
  notes: string;
  logged: boolean;
}

// Calls logged live from the website. They are retained into Hindsight and also
// listed here so the Call History page can show them after a restart.
let logged: CallRecord[] = [];
try {
  logged = JSON.parse(fs.readFileSync(LOG_FILE, "utf8"));
} catch {
  logged = [];
}
const allCalls = (): CallRecord[] => [...CALLS.map((c) => ({ ...c, logged: false })), ...logged];

function longDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  return isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

function send(res: http.ServerResponse, status: number, body: string, type = "application/json") {
  res.writeHead(status, { "Content-Type": type + "; charset=utf-8" });
  res.end(body);
}
const json = (res: http.ServerResponse, status: number, obj: unknown) => send(res, status, JSON.stringify(obj));

function readBody(req: http.IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (c) => {
      data += c;
      if (data.length > 1_000_000) {
        reject(new Error("Request too large"));
        req.destroy();
      }
    });
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = (req.url || "/").split("?")[0];

    if (req.method === "GET" && url === "/api/info") {
      const calls = allCalls();
      return json(res, 200, {
        deal: DEAL,
        bank: BANK,
        shortcuts: SHORTCUTS,
        calls,
        stakeholders: STAKEHOLDERS,
        facts: KEY_FACTS.map((f) => (f.label === "Calls in memory" ? { ...f, value: String(calls.length) } : f)),
        baselineReady: Boolean(process.env.GROQ_API_KEY),
      });
    }

    if (req.method === "POST" && url === "/api/ask") {
      const body = JSON.parse((await readBody(req)) || "{}");
      const question = String(body.question || "").trim();
      if (!question) return json(res, 400, { error: "Empty question" });
      const q = expand(question);

      if (body.memory === false) {
        // No memory: a plain LLM that has never seen this deal.
        return json(res, 200, { answer: await askWithoutMemory(q), memory: false, evidence: [] });
      }

      // With memory: Hindsight reflects over its memories; we also fetch the raw
      // recalled memories so the page can show the evidence behind the answer.
      const [answer, evidence] = await Promise.all([
        ask(BANK, q),
        recall(BANK, q).catch(() => [] as string[]),
      ]);
      const trimmed = evidence.slice(0, 6).map((t) => (t.length > 260 ? t.slice(0, 257) + "..." : t));
      return json(res, 200, { answer, memory: true, evidence: trimmed });
    }

    if (req.method === "POST" && url === "/api/log") {
      const body = JSON.parse((await readBody(req)) || "{}");
      const title = String(body.title || "Follow-up call").trim().slice(0, 80) || "Follow-up call";
      const notes = String(body.notes || "").trim();
      if (notes.length < 20) return json(res, 400, { error: "Please write at least a couple of sentences of call notes." });
      if (notes.length > 4000) return json(res, 400, { error: "Notes are too long (4000 characters max)." });
      const date = longDate(String(body.date || new Date().toISOString().slice(0, 10)));
      const n = CALLS.length + logged.length + 1;

      // RETAIN: this is the moment the agent learns something new.
      await retain(BANK, `Deal: ${DEAL}. Call ${n} (${title}) on ${date}. ${notes}`);

      logged.push({ n, title, date, notes, logged: true });
      try {
        fs.writeFileSync(LOG_FILE, JSON.stringify(logged, null, 2));
      } catch {
        // Not fatal: the call is already in Hindsight.
      }
      return json(res, 200, { ok: true, n });
    }

    if (req.method === "GET" && (url === "/" || url === "/index.html")) {
      const html = fs.readFileSync(path.join(PUBLIC_DIR, "index.html"), "utf8");
      return send(res, 200, html, "text/html");
    }

    json(res, 404, { error: "Not found" });
  } catch (e: any) {
    json(res, 500, { error: String(e?.message ?? e) });
  }
});

function listen(port: number, triesLeft = 10) {
  // Exactly one of these two handlers runs per attempt, and each removes the other,
  // so a busy port never leaves stale handlers behind.
  const onListening = () => {
    server.removeListener("error", onError);
    const link = `http://localhost:${port}`;
    console.log(`\nDealMind is running: ${link}\nPress Ctrl+C to stop.\n`);
    if (process.platform === "win32") exec(`start "" ${link}`);
  };
  const onError = (e: any) => {
    server.removeListener("listening", onListening);
    if (e.code === "EADDRINUSE" && triesLeft > 0) {
      console.log(`Port ${port} is busy, trying ${port + 1}...`);
      listen(port + 1, triesLeft - 1);
    } else {
      console.error(e);
      process.exit(1);
    }
  };
  server.once("listening", onListening);
  server.once("error", onError);
  server.listen(port);
}

listen(Number(process.env.PORT) || 3000);
