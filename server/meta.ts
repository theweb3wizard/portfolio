/**
 * server/meta.ts
 *
 * Per-route meta injection: title, description, canonical, Open Graph,
 * Twitter cards, and JSON-LD (schema.org).
 *
 * Used by:
 *   • vite-plugin-ssg-meta  → writes static HTML files at build time (Vercel)
 *   • server/vite.ts        → injects meta at request time for local dev
 */

export const SITE_URL = "https://www.theweb3wizard.xyz";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const OG_IMAGE_ALT =
  "The Web3 Wizard Labs: founder-led Web3 engineering.";

const AUTHOR_NAME = "Khalid Murtala";
const PERSONA = "The Web3 Wizard";
const ORG_NAME = "The Web3 Wizard Labs";
// Public brand shown in social cards (og:site_name). The formal entity name
// (ORG_NAME) is reserved for schema.org / legal / publisher fields.
const SITE_NAME = PERSONA;
const STUDIO_DESCRIPTION =
  "The Web3 Wizard Labs is Khalid Murtala's founder-led engineering studio. It helps Web3 businesses with stablecoin payment reconciliation, payment workflow repair, read-only treasury monitoring and transaction data cleanup, and also builds scoped AI agents, dApps and custom integrations.";

// ─── Entity schemas ────────────────────────────────────────────────────────────

const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: AUTHOR_NAME,
  alternateName: PERSONA,
  url: SITE_URL,
  jobTitle: `Web3 Payment & Treasury Engineer; founder of ${ORG_NAME}`,
  sameAs: [
    "https://github.com/theweb3wizard",
    "https://www.linkedin.com/in/theweb3wizard00",
    "https://x.com/theweb3wizard00",
    "https://t.me/theweb3wizard00",
  ],
  worksFor: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: ORG_NAME,
    url: SITE_URL,
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: ORG_NAME,
  alternateName: PERSONA,
  url: SITE_URL,
  description: STUDIO_DESCRIPTION,
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: AUTHOR_NAME,
    alternateName: PERSONA,
  },
  knowsAbout: [
    "Stablecoin payment reconciliation",
    "Crypto payment integration repair",
    "Non-custodial treasury monitoring",
    "Crypto transaction data engineering",
    "AI agents",
    "Solana application development",
    "Web3 product development",
    "dApp development",
    "Web3 automation",
    "MVP development",
    "AI-native product development",
  ],
  sameAs: [
    "https://github.com/theweb3wizard",
    "https://www.linkedin.com/in/theweb3wizard00",
    "https://x.com/theweb3wizard00",
    "https://t.me/theweb3wizard00",
  ],
};

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: ORG_NAME,
  alternateName: PERSONA,
  url: SITE_URL,
  description: STUDIO_DESCRIPTION,
  publisher: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: ORG_NAME,
  },
  author: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: AUTHOR_NAME,
  },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What does The Web3 Wizard do?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Web3 Wizard Labs is Khalid Murtala's founder-led Web3 financial operations engineering studio. It helps crypto teams reconcile stablecoin payments, repair payment workflows, monitor treasury activity and clean transaction data. AI agents, dApps and custom integrations remain available for scoped builds."
      }
    },
    {
      "@type": "Question",
      "name": "Who is it for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Web3 payment businesses, fintech teams, protocols, DAOs and finance or operations teams with a specific payment, reconciliation, treasury or transaction-data problem. Teams needing a focused AI agent or dApp can also discuss a custom build."
      }
    },
    {
      "@type": "Question",
      "name": "What types of projects do you accept?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Stablecoin payment reconciliation, payment workflow and webhook repair, read-only treasury monitoring and approval workflows, and crypto transaction data cleanup. Custom AI agents, dApps and integrations can be scoped where they solve a defined problem."
      }
    },
    {
      "@type": "Question",
      "name": "Do you build AI agents?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. AI agent development is a core capability. We have built AI agents for Telegram, Web3 workflows, and autonomous data pipelines. Every agent is built to a clear scope with defined behaviour, zero private-key custody, and documented limitations."
      }
    },
    {
      "@type": "Question",
      "name": "Do you build Solana and EVM applications?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Solana and EVM application development are primary technical focuses. The studio has built Solana monitoring tools, EVM wallet intelligence products, and application layers that integrate with both ecosystems."
      }
    },
    {
      "@type": "Question",
      "name": "Are the portfolio projects client work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. The portfolio shows founder-built reference implementations and experiments built directly by Khalid Murtala. Every project is clearly labelled so you can distinguish personal work from future client engagements."
      }
    },
    {
      "@type": "Question",
      "name": "Do you have client testimonials?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not yet. The public portfolio consists of products and experiments built directly by Khalid Murtala, clearly labelled as founder-built reference implementations. The Web3 Wizard Labs is now accepting a limited number of tightly scoped deployments for Web3 teams with a specific AI, automation, or on-chain operations problem. Each engagement is scoped clearly, measured against defined acceptance criteria, and documented transparently."
      }
    },
    {
      "@type": "Question",
      "name": "Do you perform smart-contract audits?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. The studio does not provide formal smart-contract audits, penetration tests, or security certification. Application-layer reviews and product-layer smart-contract integrations can be discussed for specific engagements."
      }
    },
    {
      "@type": "Question",
      "name": "Do you use AI to build the products?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. AI helps with research, planning, design, coding, testing, and review. Khalid Murtala directs the work, challenges the output, understands important decisions, tests key behaviour, and remains accountable for what is delivered."
      }
    },
    {
      "@type": "Question",
      "name": "How does pricing work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A diagnostic starts from $750 (3–5 days), an implementation sprint from $2,000 (typically 7–10 days), a custom build from $5,000 (typically 3–6 weeks), and a defined-scope monthly retainer from $750/month. The diagnostic is credited toward the related sprint. Scope, price, timeline and acceptance criteria are agreed before work begins."
      }
    },
    {
      "@type": "Question",
      "name": "What happens after I submit an enquiry?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Khalid Murtala reviews every inquiry personally, typically within two business days, and replies if the project looks like a good fit. If it is not the right fit, he says so clearly. Inquiry data is not stored in a database; it is delivered via Telegram notification."
      }
    }
  ]
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function serviceSchema(name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: AUTHOR_NAME,
    },
    serviceType: "Web3 Product Development",
    areaServed: "Worldwide",
  };
}

function softwareSchema(
  name: string,
  description: string,
  url?: string,
  repoUrl?: string,
) {
  const obj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: AUTHOR_NAME,
    },
    applicationCategory: "Web3 Application",
  };
  if (url) obj.url = url;
  if (repoUrl) obj.codeRepository = repoUrl;
  return obj;
}

function articleSchema(
  title: string,
  description: string,
  slug: string,
  datePublished: string,
  dateModified?: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: AUTHOR_NAME,
      alternateName: PERSONA,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: ORG_NAME,
      url: SITE_URL,
    },
    url: `${SITE_URL}/insights/${slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/insights/${slug}`,
    },
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: ORG_NAME,
    },
  };
}

function breadcrumb(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// ─── Route metadata registry ──────────────────────────────────────────────────

type RouteMeta = {
  title: string;
  description: string;
  noindex?: boolean;
  /**
   * Canonical URL override, used when two routes serve identical content and one
   * must consolidate its signals into the other. See "/profile" below.
   */
  canonicalPath?: string;
  /**
   * Explicit Open Graph image. By default every route gets its own card from
   * /og/: see ogImageFor() below. Only set this to override that convention.
   */
  ogImage?: string;
  schemas?: object[];
};

export const ROUTE_META: Record<string, RouteMeta> = {
  "/insights/stablecoin-payout-returned-after-completion": {
    title: "Returned Stablecoin Payout Reconciliation | The Web3 Wizard",
    description: "Reconcile a bank return after a stablecoin-funded payout, trace re-credits and wallet refunds, and prevent a second payout before review.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema("Stablecoin Payout Returned After Completion? How to Reconcile the Return", "Reconcile a bank return after a stablecoin-funded payout, trace re-credits and wallet refunds, and prevent a second payout before review.", "stablecoin-payout-returned-after-completion", "2027-01-02"),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        { name: "Stablecoin Payout Returned After Completion? How to Reconcile the Return", url: `${SITE_URL}/insights/stablecoin-payout-returned-after-completion` },
      ]),
    ],
  },
  "/insights/stablecoin-expired-checkout-late-payment": {
    title: "Stablecoin Invoice Paid After Expiration | The Web3 Wizard",
    description: "Handle late stablecoin receipts on expired checkout invoices, match replacement invoices to one order, and prevent duplicate fulfilment.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema("Stablecoin Invoice Paid After Expiration: Handling Late and Replacement Payments", "Handle late stablecoin receipts on expired checkout invoices, match replacement invoices to one order, and prevent duplicate fulfilment.", "stablecoin-expired-checkout-late-payment", "2027-01-02"),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        { name: "Stablecoin Invoice Paid After Expiration: Handling Late and Replacement Payments", url: `${SITE_URL}/insights/stablecoin-expired-checkout-late-payment` },
      ]),
    ],
  },
  "/insights/stablecoin-bridge-reconciliation": {
    title: "Stablecoin Bridge Reconciliation | The Web3 Wizard",
    description: "Match cross-chain USDC debits to destination receipts, track funds in transit at close, and review bridge exceptions with a worked treasury example.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema("Stablecoin Bridge Reconciliation: When USDC Is Still in Transit", "Match cross-chain USDC debits to destination receipts, track funds in transit at close, and review bridge exceptions with a worked treasury example.", "stablecoin-bridge-reconciliation", "2027-01-01"),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        { name: "Stablecoin Bridge Reconciliation: When USDC Is Still in Transit", url: `${SITE_URL}/insights/stablecoin-bridge-reconciliation` },
      ]),
    ],
  },
  "/insights/stablecoin-subscription-cancel-renewal": {
    title: "Stablecoin Subscription Cancellation | The Web3 Wizard",
    description: "Stop new subscription renewals after cancellation, reconcile late payments and preserve the paid access period. Four worked billing acceptance cases.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema("Stablecoin Subscription Cancellation: What If a Renewal Still Charges?", "Stop new subscription renewals after cancellation, reconcile late payments and preserve the paid access period. Four worked billing acceptance cases.", "stablecoin-subscription-cancel-renewal", "2027-01-01"),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        { name: "Stablecoin Subscription Cancellation: What If a Renewal Still Charges?", url: `${SITE_URL}/insights/stablecoin-subscription-cancel-renewal` },
      ]),
    ],
  },
  "/insights/stablecoin-batch-payout-reconciliation": {
    title: "Stablecoin Batch Payout Reconciliation | The Web3 Wizard",
    description: "Match each stablecoin payout to its token transfer event, not just one transaction hash. A worked batch mismatch and review checklist.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema("Stablecoin Batch Payout Reconciliation: One Transaction, Multiple Transfers", "Match each stablecoin payout to its token transfer event, not just one transaction hash. A worked batch mismatch and review checklist.", "stablecoin-batch-payout-reconciliation", "2026-12-31"),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        { name: "Stablecoin Batch Payout Reconciliation: One Transaction, Multiple Transfers", url: `${SITE_URL}/insights/stablecoin-batch-payout-reconciliation` },
      ]),
    ],
  },
  "/insights/stablecoin-deposit-memo-reconciliation": {
    title: "Missing Memo Stablecoin Reconciliation | The Web3 Wizard",
    description: "Trace shared-address stablecoin deposits, identify missing memos or tags and review unallocated funds without assigning them to the wrong customer.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema("How to Reconcile Stablecoin Deposits with Missing or Wrong Memos", "Trace shared-address stablecoin deposits, identify missing memos or tags and review unallocated funds without assigning them to the wrong customer.", "stablecoin-deposit-memo-reconciliation", "2026-12-31"),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        { name: "How to Reconcile Stablecoin Deposits with Missing or Wrong Memos", url: `${SITE_URL}/insights/stablecoin-deposit-memo-reconciliation` },
      ]),
    ],
  },
  "/insights/stablecoin-settlement-bank-reconciliation": {
    title: "Stablecoin Bank Payout Reconciliation | The Web3 Wizard",
    description: "Trace stablecoin receipts, conversion fees, holds and net bank deposits with a worked settlement example and exception checklist.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema("Stablecoin Settlement Reconciliation: From Payment Provider to Bank Deposit", "Trace stablecoin receipts, conversion fees, holds and net bank deposits with a worked settlement example and exception checklist.", "stablecoin-settlement-bank-reconciliation", "2026-12-30"),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        { name: "Stablecoin Settlement Reconciliation: From Payment Provider to Bank Deposit", url: `${SITE_URL}/insights/stablecoin-settlement-bank-reconciliation` },
      ]),
    ],
  },
  "/insights/repair-stablecoin-payment-integration": {
    title: "Repair a Stablecoin Payment Integration | The Web3 Wizard",
    description: "Diagnose a broken stablecoin payment workflow before replacing the provider. A repair decision framework, worked example and acceptance tests.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema("Should You Repair or Replace a Broken Stablecoin Payment Integration?", "Diagnose a broken stablecoin payment workflow before replacing the provider. A repair decision framework, worked example and acceptance tests.", "repair-stablecoin-payment-integration", "2026-12-30"),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        { name: "Should You Repair or Replace a Broken Stablecoin Payment Integration?", url: `${SITE_URL}/insights/repair-stablecoin-payment-integration` },
      ]),
    ],
  },
  "/insights/stablecoin-partial-overpayment-refunds": {
    title: "Partial Stablecoin Payments & Refunds | The Web3 Wizard",
    description: "Record partial payments, excess funds and approved refunds without double-crediting invoices. A practical USDC example and integration checklist.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema("How to Handle Partial Stablecoin Payments, Overpayments and Refunds", "Record partial payments, excess funds and approved refunds without double-crediting invoices. A practical USDC example and integration checklist.", "stablecoin-partial-overpayment-refunds", "2026-12-28"),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        { name: "How to Handle Partial Stablecoin Payments, Overpayments and Refunds", url: `${SITE_URL}/insights/stablecoin-partial-overpayment-refunds` },
      ]),
    ],
  },
  "/insights/stablecoin-month-end-reconciliation": {
    title: "Stablecoin Month-End Reconciliation | The Web3 Wizard",
    description: "Build a traceable close packet with wallet balance bridges, linked receipts, settlement fees, cut-off checks and unresolved exceptions.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema("Stablecoin Month-End Reconciliation: An Exception Checklist", "Build a traceable close packet with wallet balance bridges, linked receipts, settlement fees, cut-off checks and unresolved exceptions.", "stablecoin-month-end-reconciliation", "2026-12-28"),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        { name: "Stablecoin Month-End Reconciliation: An Exception Checklist", url: `${SITE_URL}/insights/stablecoin-month-end-reconciliation` },
      ]),
    ],
  },
  "/insights/usdc-payment-confirmed-invoice-unpaid": {
    title: "USDC Paid but Invoice Unpaid? | The Web3 Wizard",
    description: "Find why a confirmed USDC payment was not credited, match on-chain evidence to the invoice, and handle partial, wrong-chain and duplicate payments.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema("USDC Payment Confirmed but Invoice Still Unpaid? How to Reconcile It", "Find why a confirmed USDC payment was not credited, match on-chain evidence to the invoice, and handle partial, wrong-chain and duplicate payments.", "usdc-payment-confirmed-invoice-unpaid", "2026-12-27"),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        { name: "USDC Payment Confirmed but Invoice Still Unpaid? How to Reconcile It", url: `${SITE_URL}/insights/usdc-payment-confirmed-invoice-unpaid` },
      ]),
    ],
  },
  "/insights/prepare-crypto-transaction-records-accountant": {
    title: "Crypto Records for Your Accountant | The Web3 Wizard",
    description: "An evidence checklist for missing crypto transaction records: organize wallet and exchange exports, match transfers, and document gaps for your accountant.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema("How to Prepare Missing Crypto Transaction Records for Your Accountant", "An evidence checklist for missing crypto transaction records: organize wallet and exchange exports, match transfers, and document gaps for your accountant.", "prepare-crypto-transaction-records-accountant", "2026-12-27"),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        { name: "How to Prepare Missing Crypto Transaction Records for Your Accountant", url: `${SITE_URL}/insights/prepare-crypto-transaction-records-accountant` },
      ]),
    ],
  },
  // ── Home ──────────────────────────────────────────────────────────────────
  "/": {
    title: "Web3 Payment & Treasury Engineering | The Web3 Wizard",
    description:
      "Founder-led Web3 financial operations: stablecoin reconciliation, payment integration repair, non-custodial treasury monitoring and transaction data cleanup.",
    schemas: [WEBSITE_SCHEMA, ORGANIZATION_SCHEMA, PERSON_SCHEMA, FAQ_SCHEMA],
  },

  // ── Services ──────────────────────────────────────────────────────────────
  "/services": {
    title: "Crypto Payment & Treasury Services | The Web3 Wizard",
    description:
      "Fix crypto payment failures, reconcile invoices, monitor treasury activity and prepare traceable transaction records.",
    schemas: [
      PERSON_SCHEMA,
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Services", url: `${SITE_URL}/services` },
      ]),
    ],
  },

  "/services/product-discovery": {
    title: "Product Discovery Sprint | The Web3 Wizard",
    description:
      "Turn a Web3 idea into a build-ready direction. Define the user, scope the MVP, and decide what to build first with confidence.",
    schemas: [
      PERSON_SCHEMA,
      serviceSchema(
        "Product Discovery Sprint",
        "A focused engagement for Web3 founders who have a real problem or product idea but need clarity before committing to a build. Covers problem definition, target user, MVP scope, and build-ready product direction.",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Services", url: `${SITE_URL}/services` },
        { name: "Product Discovery Sprint", url: `${SITE_URL}/services/product-discovery` },
      ]),
    ],
  },

  "/services/web3-mvp-development": {
    title: "Web3 MVP Development | The Web3 Wizard",
    description:
      "Build a focused Web3 MVP: AI agents, Solana apps, dApps, and automation. Founder-led, AI-native execution from concept to shipped product.",
    schemas: [
      PERSON_SCHEMA,
      serviceSchema(
        "AI-Native Web3 Product Build",
        "For founders with a validated problem, product concept, prototype, or specification. Builds focused Web3 products including AI agents, Solana applications, dApps, automation tools, and MVPs.",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Services", url: `${SITE_URL}/services` },
        { name: "AI-Native Web3 Product Build", url: `${SITE_URL}/services/web3-mvp-development` },
      ]),
    ],
  },

  "/services/ai-agent-solana-engineering": {
    title: "AI Agent & Solana Engineering | The Web3 Wizard",
    description:
      "Specialist AI agent & Solana engineering: autonomous workflows, Telegram/Discord bots, Solana integrations, and on-chain data pipelines.",
    schemas: [
      PERSON_SCHEMA,
      serviceSchema(
        "AI Agent & Solana Product Engineering",
        "For teams that need specialist AI agent or Solana engineering. Covers autonomous workflows, Telegram and Discord AI agents, Solana integrations, on-chain data pipelines, and AI-powered Web3 product features.",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Services", url: `${SITE_URL}/services` },
        { name: "AI Agent & Solana Engineering", url: `${SITE_URL}/services/ai-agent-solana-engineering` },
      ]),
    ],
  },

  // ── Work ──────────────────────────────────────────────────────────────────
  "/work": {
    title: "Founder-Built Web3 Projects | The Web3 Wizard",
    description:
      "Portfolio of founder-built Web3 projects: AI agents, Solana tools, EVM wallet intelligence, and automation, shipped by Khalid Murtala.",
    schemas: [
      PERSON_SCHEMA,
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Work", url: `${SITE_URL}/work` },
      ]),
    ],
  },

  "/work/spellbook": {
    title: "Spellbook | Web3 AI Agent Marketplace | The Web3 Wizard",
    description:
      "Spellbook: a Web3 AI agent marketplace with pre-configured agents, custom commissions, USDT or USDC checkout, and milestone-tracked delivery.",
    schemas: [
      PERSON_SCHEMA,
      softwareSchema(
        "Spellbook",
        "Autonomous Web3 AI agent marketplace and workflow hub. Curated agents with USDT or USDC checkout, custom commission requests, and live milestone delivery.",
        "https://spellbook.theweb3wizard.xyz",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Work", url: `${SITE_URL}/work` },
        { name: "Spellbook", url: `${SITE_URL}/work/spellbook` },
      ]),
    ],
  },

  "/work/valor": {
    title: "Valor: Community Reward Reconciliation | The Web3 Wizard",
    description:
      "Valor is a browser-local community reward closeout desk. Review evidence, approve within budget and reconcile payout reports without moving funds.",
    schemas: [
      PERSON_SCHEMA,
      softwareSchema(
        "Valor",
        "Human-reviewed community reward closeout and payout report reconciliation. Browser-local; no payment execution or settlement verification.",
        "https://valor-tgbot.vercel.app",
        "https://github.com/theweb3wizard/Valor",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Work", url: `${SITE_URL}/work` },
        { name: "Valor", url: `${SITE_URL}/work/valor` },
      ]),
    ],
  },

  "/work/walletlens": {
    title: "WalletLens | EVM Wallet Intelligence | The Web3 Wizard",
    description:
      "WalletLens: AI-powered EVM wallet intelligence for Ethereum, Polygon, BNB, Arbitrum and Base. Paste an address for a risk score and a plain-English read.",
    schemas: [
      PERSON_SCHEMA,
      softwareSchema(
        "WalletLens",
        "AI-powered EVM wallet intelligence. Analyse ETH, Polygon, BNB, Arbitrum, and Base wallets.",
        "https://walletlens-hq.vercel.app",
        "https://github.com/theweb3wizard/walletlens",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Work", url: `${SITE_URL}/work` },
        { name: "WalletLens", url: `${SITE_URL}/work/walletlens` },
      ]),
    ],
  },

  "/work/write3": {
    title: "Write3 | Free Web3 Release Draft Desk | The Web3 Wizard",
    description:
      "Free local templates turn your supplied facts and limits into editable X and Discord drafts. No login or live AI; review before publishing.",
    schemas: [
      PERSON_SCHEMA,
      softwareSchema(
        "Write3",
        "Free local template-based release draft editor for X and Discord. No login required. Human review required; not a compliance checker.",
        "https://write3-ai.vercel.app/preview",
        "https://github.com/theweb3wizard/Write3",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Work", url: `${SITE_URL}/work` },
        { name: "Write3", url: `${SITE_URL}/work/write3` },
      ]),
    ],
  },

  "/work/agenthub": {
    title: "AgentHub | Secure AI Agent Access | The Web3 Wizard",
    description:
      "AgentHub: secure access layer for AI coding assistants. Policy-controlled DB/API access with audit trails and human approval.",
    schemas: [
      PERSON_SCHEMA,
      softwareSchema(
        "AgentHub",
        "Secure, authenticated access for AI coding assistants to databases, APIs, and infrastructure with policy control, audit trails, and human approval gates.",
        "https://agenthub-hq.vercel.app",
        "https://github.com/theweb3wizard/AgentHub",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Work", url: `${SITE_URL}/work` },
        { name: "AgentHub", url: `${SITE_URL}/work/agenthub` },
      ]),
    ],
  },

  "/work/orderflow": {
    title: "OrderFlow | AI Trading Journal | The Web3 Wizard",
    description:
      "OrderFlow: AI trading journal for Injective. Reads your on-chain history to show where you leak money and what to fix next.",
    schemas: [
      PERSON_SCHEMA,
      softwareSchema(
        "OrderFlow",
        "AI-powered trading journal for Injective Protocol. Analyses on-chain trading history and turns it into specific, evidence-based feedback.",
        "https://orderflow-hq.vercel.app",
        "https://github.com/theweb3wizard/orderflow",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Work", url: `${SITE_URL}/work` },
        { name: "OrderFlow", url: `${SITE_URL}/work/orderflow` },
      ]),
    ],
  },

  "/work/solpulse": {
    title: "SolPulse | Solana Whale Tracking | The Web3 Wizard",
    description:
      "SolPulse is a founder-built Solana whale tracker. It watches Pump.fun and Raydium wallets and sends dust-filtered alerts to Telegram within seconds.",
    schemas: [
      PERSON_SCHEMA,
      softwareSchema(
        "SolPulse",
        "Solana whale tracker. Watches Pump.fun and Raydium wallets and delivers dust-filtered movement alerts to Telegram and a live dashboard.",
        "https://solpulse-hq.vercel.app",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Work", url: `${SITE_URL}/work` },
        { name: "SolPulse", url: `${SITE_URL}/work/solpulse` },
      ]),
    ],
  },

  "/work/community-signal": {
    title: "Community Signal | The Web3 Wizard",
    description:
      "Community Signal: building-stage experiment turning Telegram and Discord activity into a clearer next action.",
    schemas: [
      PERSON_SCHEMA,
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Work", url: `${SITE_URL}/work` },
        { name: "Community Signal", url: `${SITE_URL}/work/community-signal` },
      ]),
    ],
  },

  // ── About ─────────────────────────────────────────────────────────────────
    "/trust": {
    title: "Trust & Security Architecture · The Web3 Wizard",
    description:
      "How The Web3 Wizard handles permissions, private keys, and failure modes. Zero key custody, scoped bot permissions, and founder-led engineering.",
  },
  "/founding-deployments": {
    title: "Founding Deployment Programme (5 Slots) · The Web3 Wizard",
    description:
      "Apply for one of five founding deployment slots for Web3 operational automation, community phishing shields, and Safe multisig batching.",
  },
  "/about": {
    title: "About | Khalid Murtala | The Web3 Wizard",
    description:
      "Khalid Murtala, founder of The Web3 Wizard Labs. Crypto payment and treasury engineering, plus custom AI agents, dApps and integrations.",
    schemas: [
      PERSON_SCHEMA,
      ORGANIZATION_SCHEMA,
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "About", url: `${SITE_URL}/about` },
      ]),
    ],
  },

  // ── Profile / hire ────────────────────────────────────────────────────────
  // NOTE: /profile and /hire-khalid both render ProfilePage (see client/src/App.tsx),
  // so they are byte-identical in content. /profile therefore declares /hire-khalid
  // as its canonical, so the two consolidate rather than compete as duplicates.
  // If these pages are ever given distinct content: delete canonicalPath below and
  // re-add /profile to client/public/sitemap.xml.
  "/profile": {
    title: "Khalid Murtala | AI × Web3 Engineer | The Web3 Wizard",
    description:
      "Profile of Khalid Murtala: AI agents, Web3 applications, wallet intelligence, automation, and focused MVPs. Skills, selected projects, and availability.",
    canonicalPath: "/hire-khalid",
    schemas: [
      PERSON_SCHEMA,
      ORGANIZATION_SCHEMA,
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Profile", url: `${SITE_URL}/profile` },
      ]),
    ],
  },

  "/hire-khalid": {
    title: "Hire Khalid Murtala | Web3 Payments | The Web3 Wizard",
    description:
      "Hire Khalid Murtala for payment reconciliation, payment workflow repair, treasury monitoring, transaction data and scoped AI or dApp builds.",
    schemas: [
      PERSON_SCHEMA,
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Hire Khalid", url: `${SITE_URL}/hire-khalid` },
      ]),
    ],
  },

  // ── AI agents ─────────────────────────────────────────────────────────────
  "/ai-agents": {
    title: "AI Agent Development for Web3 | The Web3 Wizard",
    description:
      "Practical AI agents for Web3: support, wallet intelligence, community ops, treasury monitoring, and controlled on-chain workflows. Founder-built.",
    schemas: [
      PERSON_SCHEMA,
      serviceSchema(
        "AI Agent Development",
        "Practical AI agents for Web3 workflows: documentation and support, wallet intelligence, community operations, treasury monitoring, developer support, research, and controlled on-chain workflows. Defined capabilities, explicit boundaries, and human approval gates.",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "AI Agents", url: `${SITE_URL}/ai-agents` },
      ]),
    ],
  },

  // ── Insights ──────────────────────────────────────────────────────────────
  "/insights": {
    title: "Web3 Insights | The Web3 Wizard",
    description:
      "Practical thinking on Web3 product decisions, AI-native development, Solana apps, MVP scoping, and dApps users understand.",
    schemas: [
      PERSON_SCHEMA,
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
      ]),
    ],
  },

  "/insights/scope-a-web3-product-before-spending-money": {
    title: "How to Scope a Web3 MVP | The Web3 Wizard",
    description:
      "A practical framework for Web3 founders: define the MVP, cut unnecessary scope, and avoid spending on the wrong features.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "How to Scope a Web3 MVP Before Spending Money",
        "A practical framework for Web3 founders deciding what to build first. How to define an MVP, cut unnecessary scope, and avoid spending on the wrong features.",
        "scope-a-web3-product-before-spending-money",
        "2026-08-13",
        "2026-08-19",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "How to Scope a Web3 MVP Before Spending Money",
          url: `${SITE_URL}/insights/scope-a-web3-product-before-spending-money`,
        },
      ]),
    ],
  },

  "/insights/why-a-web3-prototype-can-fail": {
    title: "Why a Web3 Prototype Fails With Real Users | The Web3 Wizard",
    description:
      "The gap between a working demo and a product real users can navigate. Why Web3 prototypes break under user pressure and how to close that gap before launch.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "Why a Web3 Prototype Fails With Real Users",
        "The gap between a working demo and a product real users can navigate. Why Web3 prototypes break under user pressure and how to close that gap before launch.",
        "why-a-web3-prototype-can-fail",
        "2026-08-13",
        "2026-08-19",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "Why a Web3 Prototype Fails With Real Users",
          url: `${SITE_URL}/insights/why-a-web3-prototype-can-fail`,
        },
      ]),
    ],
  },

  "/insights/use-ai-without-blindly-trusting-it": {
    title: "Using AI in Web3 Without Blind Trust | The Web3 Wizard",
    description:
      "Practical guide to AI-native Web3 development: direct AI, challenge its output, test what matters, and stay accountable.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "How to Use AI in Web3 Product Development Without Blindly Trusting It",
        "A practical guide to AI-native Web3 product development. How to direct AI, challenge its output, test what matters, and stay accountable for what gets shipped.",
        "use-ai-without-blindly-trusting-it",
        "2026-08-13",
        "2026-08-19",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "How to Use AI in Web3 Product Development Without Blindly Trusting It",
          url: `${SITE_URL}/insights/use-ai-without-blindly-trusting-it`,
        },
      ]),
    ],
  },

  "/insights/what-i-learned-shipping-seven-web3-mvps-solo": {
    title: "Seven Web3 MVPs Solo: What I Learned | The Web3 Wizard",
    description:
      "Seven founder-built Web3 products, one lesson each. What actually broke, what I would do differently, and why the code was rarely the reason a project failed.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "What I Learned Shipping Seven Web3 MVPs Solo",
        "Seven founder-built Web3 products and the lesson each one taught: scope, integrations, agent boundaries, interface as product, actionable output, documented limits, and what shipping changes about the definition of done.",
        "what-i-learned-shipping-seven-web3-mvps-solo",
        "2026-10-24",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "What I Learned Shipping Seven Web3 MVPs Solo",
          url: `${SITE_URL}/insights/what-i-learned-shipping-seven-web3-mvps-solo`,
        },
      ]),
    ],
  },

  "/insights/how-much-does-a-web3-mvp-cost": {
    title: "How Much Does a Web3 MVP Cost? | The Web3 Wizard",
    description:
      "What a Web3 MVP actually costs, which four decisions move the price up or down, and how to spend less without shipping less. Published starting points included.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "How Much Does a Web3 MVP Cost?",
        "Published starting points for a Web3 MVP, the four decisions that move the price, what makes a build cost more than expected, and how to spend less without cutting the failure paths that protect users.",
        "how-much-does-a-web3-mvp-cost",
        "2026-10-24",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "How Much Does a Web3 MVP Cost?",
          url: `${SITE_URL}/insights/how-much-does-a-web3-mvp-cost`,
        },
      ]),
    ],
  },

  "/insights/do-i-need-a-smart-contract-audit": {
    title: "Do I Need a Smart Contract Audit? | The Web3 Wizard",
    description:
      "When a smart contract audit is worth the money, when it is not, and what you still need to do if you skip one. Written by someone who does not sell audits.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "Do I Need a Smart Contract Audit?",
        "What a smart contract audit actually provides, when it is genuinely necessary, when it is not the next thing your budget should buy, and the testing and disclosure discipline you still need either way.",
        "do-i-need-a-smart-contract-audit",
        "2026-10-24",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "Do I Need a Smart Contract Audit?",
          url: `${SITE_URL}/insights/do-i-need-a-smart-contract-audit`,
        },
      ]),
    ],
  },

  "/insights/how-to-evaluate-a-web3-developer": {
    title: "How to Evaluate a Web3 Developer | The Web3 Wizard",
    description:
      "Five things worth checking before you hire a Web3 developer, the questions that reveal more than a portfolio, and the honest weaknesses in my own track record.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "How to Evaluate a Web3 Developer",
        "The five criteria worth checking before hiring a Web3 developer, questions that reveal more than a portfolio, common red flags, and an honest self-assessment against the same standard.",
        "how-to-evaluate-a-web3-developer",
        "2026-10-24",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "How to Evaluate a Web3 Developer",
          url: `${SITE_URL}/insights/how-to-evaluate-a-web3-developer`,
        },
      ]),
    ],
  },

  "/insights/web3-agency-vs-freelancer": {
    title: "Web3 Agency vs Freelancer | The Web3 Wizard",
    description:
      "An honest comparison of agencies, freelancers, and solo studios for Web3 product work, including the cases where a solo studio like mine is the wrong choice.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "Web3 Agency vs Freelancer: How to Choose",
        "When an agency is the right call, when an individual is, what a solo studio can and cannot offer, and a five-minute method for matching structure to the shape of your project.",
        "web3-agency-vs-freelancer",
        "2026-10-24",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "Web3 Agency vs Freelancer: How to Choose",
          url: `${SITE_URL}/insights/web3-agency-vs-freelancer`,
        },
      ]),
    ],
  },

  "/insights/what-is-an-ai-agent-in-web3": {
    title: "What Is an AI Agent in Web3? | The Web3 Wizard",
    description:
      "A plain definition of an AI agent in Web3, how it differs from a bot or a smart contract, and why the refusal list matters more than the list of capabilities.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "What Is an AI Agent in Web3?",
        "A plain-language definition of an AI agent in Web3: the input, the reasoning step, and the bounded action, plus what an agent is not and where one genuinely earns its place.",
        "what-is-an-ai-agent-in-web3",
        "2026-10-24",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "What Is an AI Agent in Web3?",
          url: `${SITE_URL}/insights/what-is-an-ai-agent-in-web3`,
        },
      ]),
    ],
  },

  "/insights/what-is-a-web3-mvp": {
    title: "What Is a Web3 MVP? | The Web3 Wizard",
    description:
      "What a Web3 MVP is, why the Web3 version needs failure handling in version one, and what belongs in a first build versus what can safely wait.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "What Is a Web3 MVP?",
        "What a Web3 MVP is, the four properties of Web3 that change what a minimum viable product has to include, and the difference between what belongs in version one and what does not.",
        "what-is-a-web3-mvp",
        "2026-10-24",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "What Is a Web3 MVP?",
          url: `${SITE_URL}/insights/what-is-a-web3-mvp`,
        },
      ]),
    ],
  },

  "/insights/what-is-a-product-discovery-sprint": {
    title: "What Is a Product Discovery Sprint? | The Web3 Wizard",
    description:
      "What a product discovery sprint produces, what it is not, and how to tell whether it is the right purchase for where your product stands right now.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "What Is a Product Discovery Sprint?",
        "What a product discovery sprint produces, what it is not, when it is the wrong purchase, and how a short written direction prevents the expensive build mistakes it exists to catch.",
        "what-is-a-product-discovery-sprint",
        "2026-10-24",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "What Is a Product Discovery Sprint?",
          url: `${SITE_URL}/insights/what-is-a-product-discovery-sprint`,
        },
      ]),
    ],
  },

  "/insights/what-is-wallet-intelligence": {
    title: "What Is Wallet Intelligence? | The Web3 Wizard",
    description:
      "What wallet intelligence means, the problem it actually solves, and the four things it should never claim to be. Includes a working project example.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "What Is Wallet Intelligence?",
        "What wallet intelligence means in practice, the interpretation gap it exists to close, the four things it should never claim to be, and a working example from a founder-built project.",
        "what-is-wallet-intelligence",
        "2026-10-24",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "What Is Wallet Intelligence?",
          url: `${SITE_URL}/insights/what-is-wallet-intelligence`,
        },
      ]),
    ],
  },

  // ── Start / contact (noindex) ─────────────────────────────────────────────
  "/start": {
    title: "Start a Conversation | The Web3 Wizard",
    description:
      "Tell The Web3 Wizard what you are trying to build. Discuss an AI agent, Solana application, dApp, MVP, or Web3 automation project.",
    noindex: true,
    schemas: [PERSON_SCHEMA],
  },

  // ── Legal ─────────────────────────────────────────────────────────────────
  "/privacy": {
    title: "Privacy Policy | The Web3 Wizard",
    description:
      "How The Web3 Wizard Labs handles inquiry submissions and personal information. No database. Inquiries are delivered via Telegram notification.",
    schemas: [PERSON_SCHEMA],
  },

  "/terms": {
    title: "Terms of Service | The Web3 Wizard",
    description:
      "Clear boundaries for The Web3 Wizard Labs engagements. Service scope, limitations, and what is explicitly outside scope.",
    schemas: [PERSON_SCHEMA],
  },

  // ── 18 Editorial Articles (AEO/GEO library) ─────────────────────────────
  "/insights/web3-telegram-community-automation": {
    title: "Web3 Telegram Automation Guide | The Web3 Wizard",
    description: "Automate Web3 Telegram moderation with deterministic rules, bounded bot rights, audit trails, and human escalation to protect real members.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "How to Automate a Web3 Telegram Community Without Letting an AI Agent Ban Real Members",
        "Automate Web3 Telegram moderation with deterministic rules, bounded bot rights, audit trails, and human escalation to protect real members.",
        "web3-telegram-community-automation",
        "2026-11-20",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "How to Automate a Web3 Telegram Community Without Letting an AI Agent Ban Real Members",
          url: `${SITE_URL}/insights/web3-telegram-community-automation`,
        },
      ]),
    ],
  },
  "/insights/dao-operations-automation": {
    title: "DAO Operations Automation Guide | The Web3 Wizard",
    description: "Connect contributor tasks, review gates, and treasury payouts across Discord, GitHub, and Safe multisig without losing human accountability.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "DAO Operations Automation: How to Connect Contributor Tasks, Approvals and Treasury Payouts",
        "Connect contributor tasks, review gates, and treasury payouts across Discord, GitHub, and Safe multisig without losing human accountability.",
        "dao-operations-automation",
        "2026-11-20",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "DAO Operations Automation: How to Connect Contributor Tasks, Approvals and Treasury Payouts",
          url: `${SITE_URL}/insights/dao-operations-automation`,
        },
      ]),
    ],
  },
  "/insights/dao-treasury-monitoring-dashboard": {
    title: "Multi-Chain DAO Treasury Dashboard | The Web3 Wizard",
    description: "Build a multi-wallet, multi-chain DAO treasury dashboard that tracks real liquidity, token vesting, and signer thresholds without RPC lag.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "How to Build a DAO Treasury Monitoring Dashboard Across Multiple Wallets and Chains",
        "Build a multi-wallet, multi-chain DAO treasury dashboard that tracks real liquidity, token vesting, and signer thresholds without RPC lag.",
        "dao-treasury-monitoring-dashboard",
        "2026-11-21",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "How to Build a DAO Treasury Monitoring Dashboard Across Multiple Wallets and Chains",
          url: `${SITE_URL}/insights/dao-treasury-monitoring-dashboard`,
        },
      ]),
    ],
  },
  "/insights/ai-agents-for-web3-protocols": {
    title: "AI Agents for Web3 Protocols | The Web3 Wizard",
    description: "Learn what to automate with Web3 AI agents and what to keep behind multisig approval. Safe architectures for protocols, liquidity, and ops.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "AI Agents for Web3 Protocols: What to Automate and What to Keep Behind Human Approval",
        "Learn what to automate with Web3 AI agents and what to keep behind multisig approval. Safe architectures for protocols, liquidity, and ops.",
        "ai-agents-for-web3-protocols",
        "2026-11-21",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "AI Agents for Web3 Protocols: What to Automate and What to Keep Behind Human Approval",
          url: `${SITE_URL}/insights/ai-agents-for-web3-protocols`,
        },
      ]),
    ],
  },
  "/insights/web3-community-support-agent": {
    title: "Web3 Community Support Agent Build | The Web3 Wizard",
    description: "Build a Web3 support agent that answers strictly from verified docs, cites official sources, admits uncertainty, and never touches private keys.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "How to Build a Web3 Community Support Agent That Answers From Approved Documentation",
        "Build a Web3 support agent that answers strictly from verified docs, cites official sources, admits uncertainty, and never touches private keys.",
        "web3-community-support-agent",
        "2026-11-22",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "How to Build a Web3 Community Support Agent That Answers From Approved Documentation",
          url: `${SITE_URL}/insights/web3-community-support-agent`,
        },
      ]),
    ],
  },
  "/insights/solana-program-monitoring-telegram-alerts": {
    title: "Solana Program Monitoring & Alerts | The Web3 Wizard",
    description: "Monitor Solana program logs, upgrade authority changes, and treasury wallets. Convert on-chain events into instant, filtered Telegram alerts.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "Solana Program Monitoring: How to Turn On-Chain Events, Admin Changes and Wallet Activity Into Telegram Alerts",
        "Monitor Solana program logs, upgrade authority changes, and treasury wallets. Convert on-chain events into instant, filtered Telegram alerts.",
        "solana-program-monitoring-telegram-alerts",
        "2026-11-22",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "Solana Program Monitoring: How to Turn On-Chain Events, Admin Changes and Wallet Activity Into Telegram Alerts",
          url: `${SITE_URL}/insights/solana-program-monitoring-telegram-alerts`,
        },
      ]),
    ],
  },
  "/insights/custom-web3-protocol-dashboard-metrics": {
    title: "Protocol Dashboard Metrics Guide | The Web3 Wizard",
    description: "Build custom protocol dashboards that track real user retention, organic volume, liquidation risk, and contract health beyond vanity TVL metrics.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "Custom Web3 Protocol Dashboards: What to Track Beyond TVL and Token Price",
        "Build custom protocol dashboards that track real user retention, organic volume, liquidation risk, and contract health beyond vanity TVL metrics.",
        "custom-web3-protocol-dashboard-metrics",
        "2026-11-23",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "Custom Web3 Protocol Dashboards: What to Track Beyond TVL and Token Price",
          url: `${SITE_URL}/insights/custom-web3-protocol-dashboard-metrics`,
        },
      ]),
    ],
  },
  "/insights/hire-web3-ai-agent-developer": {
    title: "Hire a Web3 AI Agent Developer | The Web3 Wizard",
    description: "10 critical technical questions to ask before hiring a Web3 AI agent developer. Audit prompt security, key boundaries, testing, and handover.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "Hire a Web3 AI Agent Developer: 10 Questions to Ask Before Commissioning a Build",
        "10 critical technical questions to ask before hiring a Web3 AI agent developer. Audit prompt security, key boundaries, testing, and handover.",
        "hire-web3-ai-agent-developer",
        "2026-11-23",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "Hire a Web3 AI Agent Developer: 10 Questions to Ask Before Commissioning a Build",
          url: `${SITE_URL}/insights/hire-web3-ai-agent-developer`,
        },
      ]),
    ],
  },
  "/insights/custom-solana-app-development": {
    title: "Custom Solana App Development | The Web3 Wizard",
    description: "Understand the full stack required for custom Solana apps: wallet adapters, priority fees, transaction simulation, indexers, and frontend state.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "Custom Solana App Development: What a Founder Needs Beyond a Smart Contract",
        "Understand the full stack required for custom Solana apps: wallet adapters, priority fees, transaction simulation, indexers, and frontend state.",
        "custom-solana-app-development",
        "2026-11-24",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "Custom Solana App Development: What a Founder Needs Beyond a Smart Contract",
          url: `${SITE_URL}/insights/custom-solana-app-development`,
        },
      ]),
    ],
  },
  "/insights/dao-build-vs-buy-operations-software": {
    title: "DAO Software: Build vs Buy Guide | The Web3 Wizard",
    description: "Decide whether to use off-the-shelf Discord bots or commission custom DAO operations software based on security, workflow fit, and maintenance.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "Build vs Buy: Should Your DAO Use an Existing Bot or Custom Operations Software?",
        "Decide whether to use off-the-shelf Discord bots or commission custom DAO operations software based on security, workflow fit, and maintenance.",
        "dao-build-vs-buy-operations-software",
        "2026-11-24",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "Build vs Buy: Should Your DAO Use an Existing Bot or Custom Operations Software?",
          url: `${SITE_URL}/insights/dao-build-vs-buy-operations-software`,
        },
      ]),
    ],
  },
  "/insights/monitor-evm-wallet-activity-risk-reports": {
    title: "EVM Wallet Monitoring & Risk Reports | The Web3 Wizard",
    description: "Monitor EVM wallet transactions, decode token approvals, detect suspicious contract interactions, and turn on-chain events into clear risk reports.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "How to Monitor EVM Wallet Activity and Generate Actionable Risk Reports",
        "Monitor EVM wallet transactions, decode token approvals, detect suspicious contract interactions, and turn on-chain events into clear risk reports.",
        "monitor-evm-wallet-activity-risk-reports",
        "2026-11-25",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "How to Monitor EVM Wallet Activity and Generate Actionable Risk Reports",
          url: `${SITE_URL}/insights/monitor-evm-wallet-activity-risk-reports`,
        },
      ]),
    ],
  },
  "/insights/web3-ai-agent-api-telegram-integration": {
    title: "Web3 AI Agent Telegram Integration | The Web3 Wizard",
    description: "Architect a secure AI agent bridging Web3 RPCs, REST APIs, and Telegram chats with authenticated webhooks, retries, and strict rate limits.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "How to Build an AI Agent That Connects Web3 APIs, Telegram and Internal Operations",
        "Architect a secure AI agent bridging Web3 RPCs, REST APIs, and Telegram chats with authenticated webhooks, retries, and strict rate limits.",
        "web3-ai-agent-api-telegram-integration",
        "2026-11-25",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "How to Build an AI Agent That Connects Web3 APIs, Telegram and Internal Operations",
          url: `${SITE_URL}/insights/web3-ai-agent-api-telegram-integration`,
        },
      ]),
    ],
  },
  "/insights/custom-web3-product-development-requirements": {
    title: "Web3 Product Requirements Guide | The Web3 Wizard",
    description: "How to translate high-level Web3 founder ideas into build-ready technical specifications, edge-case definitions, and working production software.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "Custom Web3 Product Development: From a Founder's Requirements to a Working Application",
        "How to translate high-level Web3 founder ideas into build-ready technical specifications, edge-case definitions, and working production software.",
        "custom-web3-product-development-requirements",
        "2026-11-26",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "Custom Web3 Product Development: From a Founder's Requirements to a Working Application",
          url: `${SITE_URL}/insights/custom-web3-product-development-requirements`,
        },
      ]),
    ],
  },
  "/insights/dao-treasury-reporting-ai-automation": {
    title: "DAO Treasury Reporting Automation | The Web3 Wizard",
    description: "Automate DAO treasury reporting with multi-chain reconciliation and AI summaries while keeping treasury private keys strictly separated from AI logic.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "How to Automate DAO Treasury Reporting Without Giving an AI Agent Unrestricted Transaction Authority",
        "Automate DAO treasury reporting with multi-chain reconciliation and AI summaries while keeping treasury private keys strictly separated from AI logic.",
        "dao-treasury-reporting-ai-automation",
        "2026-11-26",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "How to Automate DAO Treasury Reporting Without Giving an AI Agent Unrestricted Transaction Authority",
          url: `${SITE_URL}/insights/dao-treasury-reporting-ai-automation`,
        },
      ]),
    ],
  },
  "/insights/solana-wallet-intelligence-dashboard": {
    title: "Solana Wallet Intelligence Dashboard | The Web3 Wizard",
    description: "Build a custom Solana wallet dashboard combining real-time transaction streaming, token risk heuristics, spam token filtering, and portfolio context.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "Custom Solana Wallet Intelligence: Alerts, Risk Signals and Portfolio Context in One Dashboard",
        "Build a custom Solana wallet dashboard combining real-time transaction streaming, token risk heuristics, spam token filtering, and portfolio context.",
        "solana-wallet-intelligence-dashboard",
        "2026-11-26",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "Custom Solana Wallet Intelligence: Alerts, Risk Signals and Portfolio Context in One Dashboard",
          url: `${SITE_URL}/insights/solana-wallet-intelligence-dashboard`,
        },
      ]),
    ],
  },
  "/insights/web3-community-support-agent-onchain-context": {
    title: "Web3 Support Agent & On-Chain Data | The Web3 Wizard",
    description: "Connect your Web3 support agent to live RPC data so it can look up real transaction statuses and wallet balances instead of giving generic answers.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "Web3 Community Support Agents: Connecting FAQs, On-Chain Data and Moderator Escalation",
        "Connect your Web3 support agent to live RPC data so it can look up real transaction statuses and wallet balances instead of giving generic answers.",
        "web3-community-support-agent-onchain-context",
        "2026-11-27",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "Web3 Community Support Agents: Connecting FAQs, On-Chain Data and Moderator Escalation",
          url: `${SITE_URL}/insights/web3-community-support-agent-onchain-context`,
        },
      ]),
    ],
  },
  "/insights/connect-solana-program-dashboard-telegram-alerts": {
    title: "Connect Solana Program to Alerts | The Web3 Wizard",
    description: "Connect your Solana program to a custom web dashboard and real-time Telegram alerts using WebSockets, Anchor IDL parsing, and event pipelines.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "How to Connect a Solana Program to a Custom Protocol Dashboard and Telegram Alerts",
        "Connect your Solana program to a custom web dashboard and real-time Telegram alerts using WebSockets, Anchor IDL parsing, and event pipelines.",
        "connect-solana-program-dashboard-telegram-alerts",
        "2026-11-27",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "How to Connect a Solana Program to a Custom Protocol Dashboard and Telegram Alerts",
          url: `${SITE_URL}/insights/connect-solana-program-dashboard-telegram-alerts`,
        },
      ]),
    ],
  },
  "/insights/custom-web3-development-costs-scope": {
    title: "Custom Web3 Development Costs Guide | The Web3 Wizard",
    description: "Clear breakdown of custom Web3 development costs, what expands project scope, and how to write an engineering brief that avoids costly rework.",
    schemas: [
      PERSON_SCHEMA,
      articleSchema(
        "Custom Web3 Development Costs: What Changes the Scope and How to Brief a Product Builder",
        "Clear breakdown of custom Web3 development costs, what expands project scope, and how to write an engineering brief that avoids costly rework.",
        "custom-web3-development-costs-scope",
        "2026-11-27",
      ),
      breadcrumb([
        { name: "Home", url: SITE_URL },
        { name: "Insights", url: `${SITE_URL}/insights` },
        {
          name: "Custom Web3 Development Costs: What Changes the Scope and How to Brief a Product Builder",
          url: `${SITE_URL}/insights/custom-web3-development-costs-scope`,
        },
      ]),
    ],
  },
};

const DEFAULT_META: RouteMeta = {
  title: "Web3 Payment & Treasury Engineering | The Web3 Wizard",
  description:
    "Founder-led Web3 financial operations: stablecoin reconciliation, payment integration repair, non-custodial treasury monitoring and transaction data cleanup.",
  schemas: [PERSON_SCHEMA],
};

// ─── HTML injection ────────────────────────────────────────────────────────────

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Per-route Open Graph cards live in /og/, named after the route:
 *   "/"            -> /og/home.png
 *   "/work/valor"  -> /og/work-valor.png
 *
 * Generated by theweb3wizard.xyz-audit/generate-og-images.py.
 * The original /og-image.png remains the sitewide fallback.
 */
export function ogImageFor(pathname: string): string {
  const slug =
    pathname === "/"
      ? "home"
      : pathname.replace(/^\//, "").replace(/\/$/, "").replace(/\//g, "-");
  return `${SITE_URL}/og/${slug}.png`;
}

export function injectMetaIntoHtml(html: string, pathname: string): string {
  // Normalise pathname: strip query, hash, trailing slash except root
  const clean = pathname.split("?")[0].split("#")[0].replace(/\/$/, "") || "/";
  const meta = ROUTE_META[clean] ?? DEFAULT_META;

  const canonicalTarget = meta.canonicalPath ?? clean;
  const canonical = `${SITE_URL}${canonicalTarget === "/" ? "" : canonicalTarget}`;
  const ogImage = meta.ogImage ?? ogImageFor(clean);
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const noindex = meta.noindex ? '\n  <meta name="robots" content="noindex, nofollow" />' : "";

  const schemaBlocks = (meta.schemas ?? [])
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join("\n  ");

  const metaBlock = `
  <title>${title}</title>
  <meta name="description" content="${description}" />${noindex}
  <link rel="canonical" href="${canonical}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}" />
  <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${ogImage}" />
  <meta name="twitter:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}" />
  <meta name="twitter:site" content="@theweb3wizard00" />
  ${schemaBlocks}`;

  return html
    .replace(/<title>[^<]*<\/title>/, "")
    .replace(/<meta name="description"[^>]*>/, "")
    .replace(/<link rel="canonical"[^>]*>/, "")
    .replace(/<meta property="og:[^>]*>/g, "")
    .replace(/<meta name="twitter:[^>]*>/g, "")
    .replace("</head>", `${metaBlock}\n</head>`);
}
