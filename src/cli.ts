import * as readline from "readline";
import { BANK, ask } from "./hindsight";
import { askWithoutMemory } from "./baseline";
import { HELP, expand } from "./prompts";

// Usage: npm run cli
//        npm run cli -- --no-memory        (ask the agent with NO memory)
//        npm run cli -- "your question"    (one-shot)
async function main() {
  const args = process.argv.slice(2);
  const noMemory = args.includes("--no-memory");
  const answer = (q: string) => (noMemory ? askWithoutMemory(q) : ask(BANK, q));
  const direct = args.filter((a) => !a.startsWith("--")).join(" ").trim();

  console.log("\nDealMind - Deal Intelligence Agent (Hindsight memory)");
  console.log("=".repeat(56));
  console.log("Deal: NovaTech Solutions - Enterprise License ($125,000)");
  console.log(`Memory: ${noMemory ? "OFF (generic AI, no deal history)" : `ON (bank ${BANK})`}`);
  console.log("=".repeat(56));

  if (direct) {
    console.log("\n" + (await answer(expand(direct))));
    return;
  }

  console.log(HELP);
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const question = (s: string) => new Promise<string>((r) => rl.question(s, r));

  while (true) {
    const line = (await question("\nYou: ")).trim();
    if (!line) continue;
    if (["exit", "quit", "/exit"].includes(line.toLowerCase())) break;
    if (line === "/help") {
      console.log(HELP);
      continue;
    }
    try {
      console.log("\nAgent: " + (await answer(expand(line))));
    } catch (e: any) {
      console.error("Error:", e?.message ?? e);
    }
  }
  rl.close();
}

main().catch((e) => {
  console.error("Error:", e?.message ?? e);
  process.exit(1);
});
