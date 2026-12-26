// ─── Commercial configuration ─────────────────────────────────────────────────
// Single source of truth for engagement packages, indicative pricing, booking,
// and public contact channels. Khalid can update prices here (plus
// client/public/pricing.md) without touching page components.

export type Engagement = {
  id: string;
  index: string;
  name: string;
  tagline: string;
  forWho: string;
  priceLabel: string;
  duration: string;
  deliverables: string[];
  exclusions?: string[];
  cta: string;
  /** Value preselected in the /start inquiry form. */
  inquiryType: string;
};

export const PRICE_DISCLAIMER =
  "Indicative starting prices. Implementation sprints: 50% upfront, 50% on verified handover. Custom builds are milestone-based; monthly services are scoped separately. Confirm scope, price and timeline before starting.";

export const engagements: Engagement[] = [
  {
    id: "discovery",
    index: "01",
    name: "Treasury & Payout Ops Diagnostic",
    tagline: "Map your wallets, Safe signers, and reconciliation leaks before building.",
    forWho:
      "For finance or ops leads who need a clean wallet registry, risk map, and automation plan in 3–5 days.",
    priceLabel: "Starting from $750",
    duration: "Typical duration: 3–5 days",
    deliverables: [
      "Full wallet-to-entity registry (Safes, EOAs, initiative wallets)",
      "60-day payout & duplicate-payment leak check",
      "Safe signer and treasury monitoring gap review",
      "Accountant CSV / subledger mapping plan (Xero, QBO, Bitwave, Cryptio)",
      "Fixed-scope implementation roadmap (100% credited if you book a sprint)",
    ],
    exclusions: [
      "Formal smart-contract audits",
      "CPA tax filings or GAAP/IFRS financial sign-off",
      "Holding private keys or acting as a multisig signer",
    ],
    cta: "Book a Diagnostic",
    inquiryType: "discovery",
  },
  {
    id: "integration-sprint",
    index: "02",
    name: "Payment & Treasury Implementation Sprint",
    tagline: "Fix one agreed payment or treasury workflow and hand over traceable records and documented tests.",
    forWho:
      "For Web3 payment businesses, protocols and DAOs needing scoped payment reconciliation, webhook repair, Safe monitoring or transaction data cleanup.",
    priceLabel: "Starting from $2,000",
    duration: "Typical duration: 7–10 days (50% upfront / 50% on handover)",
    deliverables: [
      "Agreed workflow and acceptance criteria (payment, reconciliation, treasury or transaction data)",
      "Scoped implementation and relevant integration, with no private-key custody",
      "Verification of relevant failure paths, duplicate events, discrepancies or approval boundaries",
      "Traceable reporting or data exports where relevant to the written scope",
      "Tests using agreed samples, source and documentation handover, and 30-day defined-scope bug-fix coverage",
    ],
    exclusions: [
      "Formal smart-contract security audits",
      "Holding master private keys or signing Safe transactions",
      "Signed GAAP/IFRS statements or tax filings (handed to your CPA)",
    ],
    cta: "Discuss an Implementation Sprint",
    inquiryType: "integration-sprint",
  },
  {
    id: "product-build",
    index: "03",
    name: "Custom Treasury & AI Ops Build",
    tagline: "Multi-chain payout console, custom API/ERP wiring, and full workflow automation.",
    forWho:
      "For funded protocols and startups needing custom multi-entity controls, internal ops dashboards, or AI × Web3 tooling.",
    priceLabel: "Starting from $5,000",
    duration: "Typical duration: 3–6 weeks (milestone-based)",
    deliverables: [
      "Custom internal ops dashboard or multi-user approval console",
      "Multi-chain EVM / Solana wallet sync and token-flow reporting",
      "AI-assisted anomaly triage with deterministic guardrails",
      "Deployment onto your own infra & private GitHub handover",
      "Full documentation, known limitations & 30-day coverage",
    ],
    exclusions: [
      "Formal smart-contract security audits or certifications",
      "Tokenomics or financial investment advice",
      "Custodying client funds or keys",
    ],
    cta: "Scope a Custom Build",
    inquiryType: "product-build",
  },
  {
    id: "embedded",
    index: "04",
    name: "Done-For-You Monthly Ops & Close Retainer",
    tagline: "We run your payout prep, Safe alerts, and month-end pre-accounting pack for you.",
    forWho:
      "For lean Web3 teams with a recurring, clearly scoped payment, treasury or data workflow.",
    priceLabel: "Starting from $750/month",
    duration: "Monthly async retainer (business-hours SLA)",
    deliverables: [
      "Weekly/bi-weekly payout verification & Safe batch JSON prep",
      "Continuous read-only Safe & anomaly monitoring maintenance",
      "Month-end pre-accounting tie-out & labelled CPA export pack",
      "Ongoing RPC, API, and workflow updates",
    ],
    exclusions: [
      "Unbounded 24/7 on-call emergency response",
      "Signing multisig transactions or holding custody",
      "Licensed CPA tax filing or audit sign-off",
    ],
    cta: "Discuss Monthly Ops",
    inquiryType: "embedded",
  },
];

/** Legacy /start?type= values from service pages, mapped to engagement inquiry types. */
const LEGACY_TYPE_MAP: Record<string, string> = {
  "product-discovery": "discovery",
  "web3-mvp-development": "product-build",
  "ai-agent-solana-engineering": "integration-sprint",
};

export function normalizeInquiryType(raw: string | null): string {
  if (!raw) return "not-sure";
  if (LEGACY_TYPE_MAP[raw]) return LEGACY_TYPE_MAP[raw];
  if (engagements.some((e) => e.inquiryType === raw)) return raw;
  return "not-sure";
}

/** Parse the actual search string (wouter's location hook is pathname-only). */
export function getInquiryContext(search: string) {
  const params = new URLSearchParams(search);
  return {
    initialType: normalizeInquiryType(params.get("type")),
    projectParam: params.get("project") || "",
    isFitCall: params.get("intent") === "fit-call",
  };
}

// ─── Booking ──────────────────────────────────────────────────────────────────
// Configurable fit-call URL. Set VITE_BOOKING_URL in the environment (Vercel:
// Project Settings → Environment Variables). The task spec names this
// NEXT_PUBLIC_BOOKING_URL; both names are accepted, see .env.example.
// When empty, booking CTAs route to /start?intent=fit-call instead of an
// external scheduler, so production never shows a dead link.

function readEnv(key: string): string {
  try {
    const env = (import.meta as unknown as { env?: Record<string, string | undefined> })
      .env;
    return (env?.[key] ?? "").trim();
  } catch {
    return "";
  }
}

export function getBookingUrl(): string {
  return readEnv("VITE_BOOKING_URL") || readEnv("NEXT_PUBLIC_BOOKING_URL");
}

export function getBookingHref(): { href: string; external: boolean } {
  const url = getBookingUrl();
  if (url && /^https?:\/\//i.test(url)) return { href: url, external: true };
  return { href: "/start?intent=fit-call", external: false };
}

// ─── Public identity ──────────────────────────────────────────────────────────

export const CONTACT_EMAIL = "theweb3wizard00@gmail.com";

export const socialLinks = [
  { label: "GitHub", handle: "github.com/theweb3wizard", href: "https://github.com/theweb3wizard" },
  { label: "X (Twitter)", handle: "@theweb3wizard00", href: "https://x.com/theweb3wizard00" },
  { label: "LinkedIn", handle: "Khalid Murtala", href: "https://www.linkedin.com/in/theweb3wizard00" },
  { label: "Telegram", handle: "@theweb3wizard00", href: "https://t.me/theweb3wizard00" },
  { label: "Medium", handle: "@theweb3wizard00", href: "https://medium.com/@theweb3wizard00" },
  { label: "Substack", handle: "@theweb3wizard00", href: "https://substack.com/@theweb3wizard00" },
  { label: "Email", handle: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
];

export const primarySkills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "LLM APIs (OpenAI, Gemini, Groq)",
  "Telegram Bot API",
  "Solana integrations",
  "EVM integrations (ethers, on-chain data APIs)",
  "Supabase / PostgreSQL",
  "Vercel deployment",
];

export const supportingCapabilities = [
  "Solana integrations",
  "EVM integrations",
  "Wallet intelligence",
  "On-chain data",
  "Web3 automation",
  "Telegram and Discord tools",
  "APIs and data pipelines",
  "AI-powered product features",
  "Prototype refinement",
  "Product discovery",
  "Focused MVP development",
  "Technical documentation and handover",
];
