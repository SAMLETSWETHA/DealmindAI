import { BANK, ensureBank, retain, sleep } from "./hindsight";
import { CALLS, DEAL, BANK_BACKGROUND } from "./data";

// Usage: npm run seed            (retain all 5 calls)
//        npm run seed -- --upto 3 (retain only calls 1 to 3)
async function main() {
  const i = process.argv.indexOf("--upto");
  const upto = i > -1 ? Number(process.argv[i + 1]) : CALLS.length;

  await ensureBank(BANK, BANK_BACKGROUND);
  console.log(`Retaining ${upto} call(s) into Hindsight bank "${BANK}"...\n`);

  for (const call of CALLS.filter((c) => c.n <= upto)) {
    const content = `Deal: ${DEAL}. Call ${call.n} (${call.title}) on ${call.date}. ${call.notes}`;
    await retain(BANK, content);
    console.log(`  retained Call ${call.n}: ${call.title}`);
    await sleep(1500);
  }

  console.log(`\nDone. Hindsight may need up to a minute to finish processing.`);
  console.log(`Then run: npm run compare   or   npm run cli`);
}

main().catch((e) => {
  console.error("Seed failed:", e?.message ?? e);
  process.exit(1);
});
