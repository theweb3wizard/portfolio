/**
 * shared/routeMeta.ts
 *
 * Lightweight client-side route metadata for MetaManager (SPA navigation).
 * This is a subset of server/meta.ts: titles and descriptions only.
 * Full schema injection (JSON-LD, canonical, OG) happens server-side via
 * the SSG plugin at build time. This file just keeps <title> and <meta name="description">
 * in sync after client-side navigation.
 *
 * Canonical host: https://www.theweb3wizard.xyz
 */

export const SITE_URL = "https://www.theweb3wizard.xyz";
const OG_IMAGE = `${SITE_URL}/og-image.png`;

export type ClientRouteMeta = {
  title: string;
  description: string;
  noindex?: boolean;
  /** Canonical URL override: mirrors server/meta.ts. See the "/profile" entry there. */
  canonicalPath?: string;
  /** Explicit Open Graph image. Defaults to the per-route card. See ogImageFor below. */
  ogImage?: string;
};

/**
 * Per-route Open Graph cards live in /og/, named after the route:
 *   "/"           -> /og/home.png
 *   "/work/valor" -> /og/work-valor.png
 *
 * Mirrors ogImageFor() in server/meta.ts: the two must produce identical slugs.
 * verify-seo.mjs asserts that every og:image URL resolves to a real file, so any
 * drift fails the check rather than shipping a broken card.
 */
export function ogImageFor(pathname: string): string {
  const slug =
    pathname === "/"
      ? "home"
      : pathname.replace(/^\//, "").replace(/\/$/, "").replace(/\//g, "-");
  return `${SITE_URL}/og/${slug}.png`;
}

export const CLIENT_ROUTE_META: Record<string, ClientRouteMeta> = {
  "/insights/stablecoin-payout-returned-after-completion": {
    title: "Returned Stablecoin Payout Reconciliation | The Web3 Wizard",
    description: "Reconcile a bank return after a stablecoin-funded payout, trace re-credits and wallet refunds, and prevent a second payout before review.",
  },
  "/insights/stablecoin-expired-checkout-late-payment": {
    title: "Stablecoin Invoice Paid After Expiration | The Web3 Wizard",
    description: "Handle late stablecoin receipts on expired checkout invoices, match replacement invoices to one order, and prevent duplicate fulfilment.",
  },
  "/insights/stablecoin-bridge-reconciliation": {
    title: "Stablecoin Bridge Reconciliation | The Web3 Wizard",
    description: "Match cross-chain USDC debits to destination receipts, track funds in transit at close, and review bridge exceptions with a worked treasury example.",
  },
  "/insights/stablecoin-subscription-cancel-renewal": {
    title: "Stablecoin Subscription Cancellation | The Web3 Wizard",
    description: "Stop new subscription renewals after cancellation, reconcile late payments and preserve the paid access period. Four worked billing acceptance cases.",
  },
  "/insights/stablecoin-batch-payout-reconciliation": {
    title: "Stablecoin Batch Payout Reconciliation | The Web3 Wizard",
    description: "Match each stablecoin payout to its token transfer event, not just one transaction hash. A worked batch mismatch and review checklist.",
  },
  "/insights/stablecoin-deposit-memo-reconciliation": {
    title: "Missing Memo Stablecoin Reconciliation | The Web3 Wizard",
    description: "Trace shared-address stablecoin deposits, identify missing memos or tags and review unallocated funds without assigning them to the wrong customer.",
  },
  "/insights/stablecoin-settlement-bank-reconciliation": {
    title: "Stablecoin Bank Payout Reconciliation | The Web3 Wizard",
    description: "Trace stablecoin receipts, conversion fees, holds and net bank deposits with a worked settlement example and exception checklist.",
  },
  "/insights/repair-stablecoin-payment-integration": {
    title: "Repair a Stablecoin Payment Integration | The Web3 Wizard",
    description: "Diagnose a broken stablecoin payment workflow before replacing the provider. A repair decision framework, worked example and acceptance tests.",
  },
  "/insights/stablecoin-partial-overpayment-refunds": {
    title: "Partial Stablecoin Payments & Refunds | The Web3 Wizard",
    description: "Record partial payments, excess funds and approved refunds without double-crediting invoices. A practical USDC example and integration checklist.",
  },
  "/insights/stablecoin-month-end-reconciliation": {
    title: "Stablecoin Month-End Reconciliation | The Web3 Wizard",
    description: "Build a traceable close packet with wallet balance bridges, linked receipts, settlement fees, cut-off checks and unresolved exceptions.",
  },
  "/insights/usdc-payment-confirmed-invoice-unpaid": {
    title: "USDC Paid but Invoice Unpaid? | The Web3 Wizard",
    description: "Find why a confirmed USDC payment was not credited, match on-chain evidence to the invoice, and handle partial, wrong-chain and duplicate payments.",
  },
  "/insights/prepare-crypto-transaction-records-accountant": {
    title: "Crypto Records for Your Accountant | The Web3 Wizard",
    description: "An evidence checklist for missing crypto transaction records: organize wallet and exchange exports, match transfers, and document gaps for your accountant.",
  },
  "/": {
    title: "Web3 Payment & Treasury Engineering | The Web3 Wizard",
    description: "Founder-led Web3 financial operations: stablecoin reconciliation, payment integration repair, non-custodial treasury monitoring and transaction data cleanup.",
  },
  "/services": {
    title: "Crypto Payment & Treasury Services | The Web3 Wizard",
    description: "Fix crypto payment failures, reconcile invoices, monitor treasury activity and prepare traceable transaction records.",
  },
  "/services/product-discovery": {
    title: "Product Discovery Sprint | The Web3 Wizard",
    description: "Turn a Web3 idea into a build-ready direction. Define the user, scope the MVP, and decide what to build first with confidence.",
  },
  "/services/web3-mvp-development": {
    title: "Web3 MVP Development | The Web3 Wizard",
    description: "Build a focused Web3 MVP: AI agents, Solana apps, dApps, and automation. Founder-led, AI-native execution from concept to shipped product.",
  },
  "/services/ai-agent-solana-engineering": {
    title: "AI Agent & Solana Engineering | The Web3 Wizard",
    description: "Specialist AI agent & Solana engineering: autonomous workflows, Telegram/Discord bots, Solana integrations, and on-chain data pipelines.",
  },
  "/work": {
    title: "Founder-Built Web3 Projects | The Web3 Wizard",
    description: "Portfolio of founder-built Web3 projects: AI agents, Solana tools, EVM wallet intelligence, and automation, shipped by Khalid Murtala.",
  },
  "/work/spellbook": {
    title: "Spellbook | Web3 AI Agent Marketplace | The Web3 Wizard",
    description: "Spellbook is a Web3 AI agent marketplace with USDT or USDC checkout, custom build commissions, and milestone-tracked handover.",
  },
  "/work/valor": {
    title: "Valor: Community Reward Reconciliation | The Web3 Wizard",
    description: "Valor is a browser-local community reward closeout desk. Review evidence, approve within budget and reconcile payout reports without moving funds.",
  },
  "/work/walletlens": {
    title: "WalletLens | EVM Wallet Intelligence | The Web3 Wizard",
    description: "WalletLens: AI-powered EVM wallet intelligence for Ethereum, Polygon, BNB, Arbitrum and Base. Paste an address for a risk score and a plain-English read.",
  },
  "/work/write3": {
    title: "Write3 | Free Web3 Release Draft Desk | The Web3 Wizard",
    description: "Free local templates turn your supplied facts and limits into editable X and Discord drafts. No login or live AI; review before publishing.",
  },
  "/work/orderflow": {
    title: "OrderFlow | AI Trading Journal | The Web3 Wizard",
    description: "OrderFlow: AI trading journal for Injective. Reads your on-chain history to show where you leak money and what to fix next.",
  },
  "/work/agenthub": {
    title: "AgentHub | Secure AI Agent Access | The Web3 Wizard",
    description: "AgentHub: secure access layer for AI coding assistants. Policy-controlled DB/API access with audit trails and human approval.",
  },
  "/work/solpulse": {
    title: "SolPulse | Solana Whale Tracking | The Web3 Wizard",
    description: "SolPulse is a founder-built Solana whale tracker. It watches Pump.fun and Raydium wallets and sends dust-filtered alerts to Telegram within seconds.",
  },
  "/work/community-signal": {
    title: "Community Signal | The Web3 Wizard",
    description: "Community Signal: building-stage experiment turning Telegram and Discord activity into a clearer next action.",
  },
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
    description: "Khalid Murtala, founder of The Web3 Wizard Labs. Crypto payment and treasury engineering, plus custom AI agents, dApps and integrations.",
  },
  "/profile": {
    title: "Khalid Murtala | AI × Web3 Engineer | The Web3 Wizard",
    description: "Profile of Khalid Murtala: AI agents, Web3 applications, wallet intelligence, automation, and focused MVPs. Skills, selected projects, and availability.",
    canonicalPath: "/hire-khalid",
  },
  "/hire-khalid": {
    title: "Hire Khalid Murtala | Web3 Payments | The Web3 Wizard",
    description: "Hire Khalid Murtala for payment reconciliation, payment workflow repair, treasury monitoring, transaction data and scoped AI or dApp builds.",
  },
  "/ai-agents": {
    title: "AI Agent Development for Web3 | The Web3 Wizard",
    description: "Practical AI agents for Web3: support, wallet intelligence, community ops, treasury monitoring, and controlled on-chain workflows. Founder-built.",
  },
  "/insights": {
    title: "Web3 Insights | The Web3 Wizard",
    description: "Practical thinking on Web3 product decisions, AI-native development, Solana apps, MVP scoping, and dApps users understand.",
  },
  "/insights/scope-a-web3-product-before-spending-money": {
    title: "How to Scope a Web3 MVP | The Web3 Wizard",
    description: "A practical framework for Web3 founders: define the MVP, cut unnecessary scope, and avoid spending on the wrong features.",
  },
  "/insights/why-a-web3-prototype-can-fail": {
    title: "Why a Web3 Prototype Fails With Real Users | The Web3 Wizard",
    description: "The gap between a working demo and a product real users can navigate. Why Web3 prototypes break under user pressure and how to close that gap before launch.",
  },
  "/insights/use-ai-without-blindly-trusting-it": {
    title: "Using AI in Web3 Without Blind Trust | The Web3 Wizard",
    description: "Practical guide to AI-native Web3 development: direct AI, challenge its output, test what matters, and stay accountable.",
  },
  "/insights/what-i-learned-shipping-seven-web3-mvps-solo": {
    title: "Seven Web3 MVPs Solo: What I Learned | The Web3 Wizard",
    description: "Seven founder-built Web3 products, one lesson each. What actually broke, what I would do differently, and why the code was rarely the reason a project failed.",
  },
  "/insights/how-much-does-a-web3-mvp-cost": {
    title: "How Much Does a Web3 MVP Cost? | The Web3 Wizard",
    description: "What a Web3 MVP actually costs, which four decisions move the price up or down, and how to spend less without shipping less. Published starting points included.",
  },
  "/insights/do-i-need-a-smart-contract-audit": {
    title: "Do I Need a Smart Contract Audit? | The Web3 Wizard",
    description: "When a smart contract audit is worth the money, when it is not, and what you still need to do if you skip one. Written by someone who does not sell audits.",
  },
  "/insights/how-to-evaluate-a-web3-developer": {
    title: "How to Evaluate a Web3 Developer | The Web3 Wizard",
    description: "Five things worth checking before you hire a Web3 developer, the questions that reveal more than a portfolio, and the honest weaknesses in my own track record.",
  },
  "/insights/web3-agency-vs-freelancer": {
    title: "Web3 Agency vs Freelancer | The Web3 Wizard",
    description: "An honest comparison of agencies, freelancers, and solo studios for Web3 product work, including the cases where a solo studio like mine is the wrong choice.",
  },
  "/insights/what-is-an-ai-agent-in-web3": {
    title: "What Is an AI Agent in Web3? | The Web3 Wizard",
    description: "A plain definition of an AI agent in Web3, how it differs from a bot or a smart contract, and why the refusal list matters more than the list of capabilities.",
  },
  "/insights/what-is-a-web3-mvp": {
    title: "What Is a Web3 MVP? | The Web3 Wizard",
    description: "What a Web3 MVP is, why the Web3 version needs failure handling in version one, and what belongs in a first build versus what can safely wait.",
  },
  "/insights/what-is-a-product-discovery-sprint": {
    title: "What Is a Product Discovery Sprint? | The Web3 Wizard",
    description: "What a product discovery sprint produces, what it is not, and how to tell whether it is the right purchase for where your product stands right now.",
  },
  "/insights/what-is-wallet-intelligence": {
    title: "What Is Wallet Intelligence? | The Web3 Wizard",
    description: "What wallet intelligence means, the problem it actually solves, and the four things it should never claim to be. Includes a working project example.",
  },
  "/start": {
    title: "Start a Conversation | The Web3 Wizard",
    description: "Tell The Web3 Wizard what you are trying to build. Discuss an AI agent, Solana application, dApp, MVP, or Web3 automation project.",
    noindex: true,
  },
  "/privacy": {
    title: "Privacy Policy | The Web3 Wizard",
    description: "How The Web3 Wizard Labs handles inquiry submissions and personal information. No database. Inquiries are delivered via Telegram notification.",
  },
  "/terms": {
    title: "Terms of Service | The Web3 Wizard",
    description: "Clear boundaries for The Web3 Wizard Labs engagements. Service scope, limitations, and what is explicitly outside scope.",
  },
  "/insights/web3-telegram-community-automation": {
    title: "Web3 Telegram Automation Guide | The Web3 Wizard",
    description: "Automate Web3 Telegram moderation with deterministic rules, bounded bot rights, audit trails, and human escalation to protect real members.",
  },
  "/insights/dao-operations-automation": {
    title: "DAO Operations Automation Guide | The Web3 Wizard",
    description: "Connect contributor tasks, review gates, and treasury payouts across Discord, GitHub, and Safe multisig without losing human accountability.",
  },
  "/insights/dao-treasury-monitoring-dashboard": {
    title: "Multi-Chain DAO Treasury Dashboard | The Web3 Wizard",
    description: "Build a multi-wallet, multi-chain DAO treasury dashboard that tracks real liquidity, token vesting, and signer thresholds without RPC lag.",
  },
  "/insights/ai-agents-for-web3-protocols": {
    title: "AI Agents for Web3 Protocols | The Web3 Wizard",
    description: "Learn what to automate with Web3 AI agents and what to keep behind multisig approval. Safe architectures for protocols, liquidity, and ops.",
  },
  "/insights/web3-community-support-agent": {
    title: "Web3 Community Support Agent Build | The Web3 Wizard",
    description: "Build a Web3 support agent that answers strictly from verified docs, cites official sources, admits uncertainty, and never touches private keys.",
  },
  "/insights/solana-program-monitoring-telegram-alerts": {
    title: "Solana Program Monitoring & Alerts | The Web3 Wizard",
    description: "Monitor Solana program logs, upgrade authority changes, and treasury wallets. Convert on-chain events into instant, filtered Telegram alerts.",
  },
  "/insights/custom-web3-protocol-dashboard-metrics": {
    title: "Protocol Dashboard Metrics Guide | The Web3 Wizard",
    description: "Build custom protocol dashboards that track real user retention, organic volume, liquidation risk, and contract health beyond vanity TVL metrics.",
  },
  "/insights/hire-web3-ai-agent-developer": {
    title: "Hire a Web3 AI Agent Developer | The Web3 Wizard",
    description: "10 critical technical questions to ask before hiring a Web3 AI agent developer. Audit prompt security, key boundaries, testing, and handover.",
  },
  "/insights/custom-solana-app-development": {
    title: "Custom Solana App Development | The Web3 Wizard",
    description: "Understand the full stack required for custom Solana apps: wallet adapters, priority fees, transaction simulation, indexers, and frontend state.",
  },
  "/insights/dao-build-vs-buy-operations-software": {
    title: "DAO Software: Build vs Buy Guide | The Web3 Wizard",
    description: "Decide whether to use off-the-shelf Discord bots or commission custom DAO operations software based on security, workflow fit, and maintenance.",
  },
  "/insights/monitor-evm-wallet-activity-risk-reports": {
    title: "EVM Wallet Monitoring & Risk Reports | The Web3 Wizard",
    description: "Monitor EVM wallet transactions, decode token approvals, detect suspicious contract interactions, and turn on-chain events into clear risk reports.",
  },
  "/insights/web3-ai-agent-api-telegram-integration": {
    title: "Web3 AI Agent Telegram Integration | The Web3 Wizard",
    description: "Architect a secure AI agent bridging Web3 RPCs, REST APIs, and Telegram chats with authenticated webhooks, retries, and strict rate limits.",
  },
  "/insights/custom-web3-product-development-requirements": {
    title: "Web3 Product Requirements Guide | The Web3 Wizard",
    description: "How to translate high-level Web3 founder ideas into build-ready technical specifications, edge-case definitions, and working production software.",
  },
  "/insights/dao-treasury-reporting-ai-automation": {
    title: "DAO Treasury Reporting Automation | The Web3 Wizard",
    description: "Automate DAO treasury reporting with multi-chain reconciliation and AI summaries while keeping treasury private keys strictly separated from AI logic.",
  },
  "/insights/solana-wallet-intelligence-dashboard": {
    title: "Solana Wallet Intelligence Dashboard | The Web3 Wizard",
    description: "Build a custom Solana wallet dashboard combining real-time transaction streaming, token risk heuristics, spam token filtering, and portfolio context.",
  },
  "/insights/web3-community-support-agent-onchain-context": {
    title: "Web3 Support Agent & On-Chain Data | The Web3 Wizard",
    description: "Connect your Web3 support agent to live RPC data so it can look up real transaction statuses and wallet balances instead of giving generic answers.",
  },
  "/insights/connect-solana-program-dashboard-telegram-alerts": {
    title: "Connect Solana Program to Alerts | The Web3 Wizard",
    description: "Connect your Solana program to a custom web dashboard and real-time Telegram alerts using WebSockets, Anchor IDL parsing, and event pipelines.",
  },
  "/insights/custom-web3-development-costs-scope": {
    title: "Custom Web3 Development Costs Guide | The Web3 Wizard",
    description: "Clear breakdown of custom Web3 development costs, what expands project scope, and how to write an engineering brief that avoids costly rework.",
  },

};
