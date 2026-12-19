export const DEAL = "NovaTech Solutions - Enterprise License ($125,000)";

export const BANK_BACKGROUND =
  "Sales memory for Cloudgate, a single sign-on and identity platform. Tracks every call on the " +
  "NovaTech Solutions deal: stakeholders, objections, competitors, pricing, commitments and buying signals.";

export interface Call {
  n: number;
  title: string;
  date: string;
  notes: string;
}

export const CALLS: Call[] = [
  {
    n: 1,
    title: "Discovery call",
    date: "October 6, 2026",
    notes:
      "Attendees: Priya Menon (VP Engineering at NovaTech, our champion) and our rep Arjun Rao. " +
      "NovaTech has 1,200 employees and had three SSO outages last quarter, each blocking engineers for about two hours. " +
      "New hire onboarding takes 4 days because access is provisioned by hand. Priya's budget range is $100K to $150K. " +
      "She is also evaluating Okta. She wants a decision by December 15 and go-live by January 31. " +
      "Arjun promised to send Cloudgate's SOC 2 Type II report by October 9.",
  },
  {
    n: 2,
    title: "Product demo",
    date: "October 20, 2026",
    notes:
      "Attendees: Priya Menon and Daniel Brooks (CISO at NovaTech). Priya loved the automated provisioning workflow " +
      "and said it would cut onboarding from 4 days to under a day. Daniel raised a security concern: NovaTech has a German " +
      "subsidiary, so EU data residency is a hard requirement. He also asked for a third-party penetration test summary. " +
      "Arjun promised to send the pen test summary by October 27 and to confirm the EU region. " +
      "Daniel is skeptical of vendors and checks every claim, so lead with documents, not slides.",
  },
  {
    n: 3,
    title: "Pricing discussion",
    date: "November 5, 2026",
    notes:
      "Attendees: Priya Menon and Rahul Verma (CFO at NovaTech). Rahul said our $125,000 quote is about 18 percent above " +
      "Okta's $105,000 quote. Objection: price. Arjun offered a 10 percent discount for a two-year contract. Rahul rejected it: " +
      "he dislikes multi-year lock-in and wants quarterly billing instead. What worked: when Arjun framed the cost of downtime " +
      "(about $40,000 per outage, three outages last quarter), Rahul asked for an ROI sheet. Arjun promised the ROI sheet by November 12. " +
      "Problem: the pen test summary promised to Daniel on October 27 was never sent, and Daniel complained to Priya about it.",
  },
  {
    n: 4,
    title: "Technical proof of concept review",
    date: "November 19, 2026",
    notes:
      "Attendees: Priya Menon, Daniel Brooks and Meera Iyer (IT Director at NovaTech). The two-week proof of concept succeeded: " +
      "SAML and SCIM provisioning worked with Workday. Arjun finally sent the pen test summary and confirmed the EU region, " +
      "which satisfied Daniel's data residency concern. New competitor raised by Meera: Microsoft Entra, which is bundled in NovaTech's " +
      "existing Microsoft E5 licenses, so it looks free to them. New blockers: NovaTech legal must review our data processing agreement (DPA), " +
      "and procurement requires a vendor security questionnaire. Arjun sent the ROI sheet late, on November 16.",
  },
  {
    n: 5,
    title: "Negotiation call",
    date: "December 3, 2026",
    notes:
      "Attendees: Priya Menon, Rahul Verma and Tom Alvarez (Procurement Lead at NovaTech, newly introduced). " +
      "Rahul asked for a revised proposal at $118,000 with quarterly billing, no multi-year commitment. " +
      "Priya said go-live must happen by January 31 and asked for a contract draft. Tom asked for a reference customer in fintech. " +
      "These are strong buying signals: contract draft requested, procurement introduced, reference requested. " +
      "Arjun promised the revised proposal by December 10 and a fintech reference call. Open items: DPA redlines from legal, " +
      "the vendor security questionnaire, and the Microsoft Entra comparison. Arjun should position Cloudgate's provisioning " +
      "and outage reduction against Entra's bundled price.",
  },
];

export const STAKEHOLDERS = [
  { name: "Priya Menon", title: "VP Engineering", role: "Champion", cares: "Faster onboarding and fewer SSO outages. Needs go-live by January 31." },
  { name: "Daniel Brooks", title: "CISO", role: "Security", cares: "EU data residency and documented proof. Skeptical of vendor claims." },
  { name: "Rahul Verma", title: "CFO", role: "Budget", cares: "Price versus Okta. Wants quarterly billing and no multi-year lock-in." },
  { name: "Meera Iyer", title: "IT Director", role: "Evaluator", cares: "Raised Microsoft Entra, which is bundled in their E5 licenses." },
  { name: "Tom Alvarez", title: "Procurement Lead", role: "Procurement", cares: "Vendor security questionnaire and a fintech reference customer." },
];

export const KEY_FACTS = [
  { label: "Our quote", value: "$125,000" },
  { label: "Okta quote", value: "$105,000" },
  { label: "Customer ask", value: "$118,000" },
  { label: "Decision target", value: "Dec 15, 2026" },
  { label: "Go-live target", value: "Jan 31, 2027" },
  { label: "Calls in memory", value: "5" },
];
