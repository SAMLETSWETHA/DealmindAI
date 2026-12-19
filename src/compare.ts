import { BANK, ask } from "./hindsight";
import { askWithoutMemory } from "./baseline";
import { SHORTCUTS } from "./prompts";

// Same questions, asked twice: once with no memory, once with Hindsight memory.
const QUESTIONS = ["/briefing", "/pricing", "/followups"];

async function main() {
  for (const key of QUESTIONS) {
    const q = SHORTCUTS[key];
    console.log("\n" + "#".repeat(70));
    console.log(`QUESTION: ${q}`);
    console.log("#".repeat(70));

    console.log("\n--- WITHOUT MEMORY (generic AI) ---");
    console.log(await askWithoutMemory(q));

    console.log("\n--- WITH HINDSIGHT MEMORY ---");
    console.log(await ask(BANK, q));
  }
}

main().catch((e) => {
  console.error("Compare failed:", e?.message ?? e);
  process.exit(1);
});
