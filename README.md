# DealMind: a sales agent that remembers every call

DealMind is a Deal Intelligence Agent for sales reps. Every call on a deal is retained into
[Hindsight](https://github.com/vectorize-io/hindsight) agent memory. Before the next call, the rep asks
"brief me", "how do I handle the pricing objection" or "what did I promise and miss", and the agent answers
from what it actually remembers: who said what, which promises were late, which tactics failed.

## How Hindsight memory is used

| Operation | Where | What it does |
|-----------|-------|--------------|
| `retain`  | `src/seed.ts`, `POST /api/log` in `src/server.ts` | Stores each call. Hindsight extracts facts, people, dates and relationships. Logging a call on the website retains it live. |
| `recall`  | `src/server.ts` (`/api/ask`) | Raw memory search. The website shows these memories as the evidence behind every answer. |
| `reflect` | `src/hindsight.ts` (`ask`) | Reasons over all memories and writes the answer. Newer calls override older facts. |

```
Browser  ->  Node server (src/server.ts)  ->  Hindsight Cloud (retain / recall / reflect)
                       \->  Groq LLM (the "without memory" baseline only)
```

## The before/after story

- **Without memory:** a plain LLM on Groq with no deal history. It gives generic sales advice.
- **With memory:** the same question answered by Hindsight, naming Priya, Daniel and Rahul, the $125,000 vs
  $105,000 Okta gap, the late pen test summary and the Microsoft Entra surprise, with the call each fact came from.
- **Learning live:** log a new call on the **Log a Call** page, and the next answer updates (a promise that was open
  is now resolved).

## Website pages

Overview, Ask the Agent, Log a Call, Call History, Memory Demo (side by side).

## Run it

```bash
npm install
copy .env.example .env      # then add your Hindsight and Groq keys to .env
npm run seed                # retain the 5 demo calls into Hindsight
npm run web                 # the website, address is printed in the terminal
```

Terminal versions: `npm run cli`, `npm run compare`, `npm run learn`.

## Configuration

| Variable | Purpose |
|----------|---------|
| `HINDSIGHT_API_KEY` | Hindsight Cloud API key |
| `HINDSIGHT_BASE_URL` | Defaults to `https://api.hindsight.vectorize.io` |
| `HINDSIGHT_BANK_ID` | Memory bank name, default `DEALMIND` |
| `GROQ_API_KEY` | Free key for the no-memory baseline (console.groq.com) |
| `PORT` | Website port, default 3000 |
