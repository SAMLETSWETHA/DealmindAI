export const SHORTCUTS: Record<string, string> = {
  "/briefing":
    "Give me a pre-call briefing for my next call with NovaTech: who is involved, what they care about, what is open, and what I promised.",
  "/pricing":
    "How should I handle the pricing objection? What worked and what failed in earlier pricing talks, and who objected?",
  "/competitors":
    "What is our competitive position? Which competitors came up, who raised them, and how should I respond?",
  "/signals": "What buying signals have we seen so far, and how strong are they?",
  "/followups":
    "What commitments did I make that are open or were late? What did the customer promise us?",
  "/health": "Assess the health of this deal. What are the biggest risks and what is going well?",
};

export const HELP = [
  "Shortcuts: /briefing  /pricing  /competitors  /signals  /followups  /health",
  "Or type any question about the deal. Type exit to quit.",
].join("\n");

export function expand(input: string): string {
  return SHORTCUTS[input.trim().toLowerCase()] ?? input;
}
