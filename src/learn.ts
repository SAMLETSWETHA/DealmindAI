import { BANK, ensureBank, retain, ask, sleep } from "./hindsight";
import { CALLS, DEAL, BANK_BACKGROUND } from "./data";

// Shows the learning curve: the same question after call 1, call 3 and call 5.
// Uses a fresh temporary bank so the progression always starts from zero.
const QUESTION = "Give me a pre-call briefing for my next call with NovaTech.";
const SHOW_AFTER = [1, 3, 5];

async function main() {
  const bank = `${BANK}-learn-${Date.now().toString(36)}`;
  await ensureBank(bank, BANK_BACKGROUND);
  console.log(`Fresh bank: ${bank}\nQuestion each time: "${QUESTION}"\n`);

  for (const call of CALLS) {
    await retain(bank, `Deal: ${DEAL}. Call ${call.n} (${call.title}) on ${call.date}. ${call.notes}`);
    if (!SHOW_AFTER.includes(call.n)) continue;

    await sleep(8000); // give Hindsight a moment to process the new memories
    console.log("#".repeat(70));
    console.log(`AFTER CALL ${call.n} (${call.title})`);
    console.log("#".repeat(70));
    console.log(await ask(bank, QUESTION) + "\n");
  }
}

main().catch((e) => {
  console.error("Learn failed:", e?.message ?? e);
  process.exit(1);
});
