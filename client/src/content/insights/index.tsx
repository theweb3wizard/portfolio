/**
 * client/src/content/insights/index.tsx
 *
 * Registry of insight article bodies, keyed by slug.
 *
 * Adding an article touches four places:
 *   1. this file (the body component)
 *   2. client/src/site.ts (the `insights` array: title, description, category, reading time)
 *   3. server/meta.ts and shared/routeMeta.ts (title, description, schema)
 *   4. vite-plugin-ssg-meta.ts SSG_ROUTES, client/public/sitemap.xml, client/public/llms.txt
 *
 * The prerender step fails the build if a page in SSG_ROUTES renders fewer than
 * 60 words, so an empty or forgotten body cannot ship silently.
 */
import type { ComponentType } from "react";

import ScopeAWeb3ProductBeforeSpendingMoney from "./scope-a-web3-product-before-spending-money";
import WhyAWeb3PrototypeCanFail from "./why-a-web3-prototype-can-fail";
import UseAiWithoutBlindlyTrustingIt from "./use-ai-without-blindly-trusting-it";
import WhatILearnedShippingSevenWeb3MvpsSolo from "./what-i-learned-shipping-seven-web3-mvps-solo";

import {
  WhatIsAnAiAgentInWeb3,
  WhatIsAWeb3Mvp,
  WhatIsAProductDiscoverySprint,
  WhatIsWalletIntelligence,
} from "./definitional";

import { HowMuchDoesAWeb3MvpCost, Web3AgencyVsFreelancer } from "./commercial-a";
import { DoINeedASmartContractAudit, HowToEvaluateAWeb3Developer } from "./commercial-b";

import {
  Web3TelegramCommunityAutomation,
  Web3CommunitySupportAgent,
  Web3AiAgentApiTelegramIntegration,
  Web3CommunitySupportAgentOnchainContext,
} from "./telegram-automation";

import {
  DaoOperationsAutomation,
  DaoTreasuryMonitoringDashboard,
  DaoBuildVsBuyOperationsSoftware,
  DaoTreasuryReportingAiAutomation,
} from "./dao-operations";

import {
  SolanaProgramMonitoringTelegramAlerts,
  CustomSolanaAppDevelopment,
  SolanaWalletIntelligenceDashboard,
  ConnectSolanaProgramDashboardTelegramAlerts,
} from "./solana-engineering";

import {
  AiAgentsForWeb3Protocols,
  HireWeb3AiAgentDeveloper,
} from "./ai-agent-architecture";

import {
  CustomWeb3ProtocolDashboardMetrics,
  MonitorEvmWalletActivityRiskReports,
  CustomWeb3ProductDevelopmentRequirements,
  CustomWeb3DevelopmentCostsScope,
} from "./web3-product-strategy";

import { UsdcPaymentConfirmedInvoiceUnpaid, PrepareCryptoTransactionRecordsAccountant } from "./financial-operations";

import { StablecoinPartialOverpayment } from "./payment-exceptions";

import { StablecoinMonthEndExceptions } from "./payment-exceptions";

import { StablecoinSettlementBankReconciliation, RepairStablecoinPaymentIntegration } from "./settlement-and-repair";

import { StablecoinBatchPayoutReconciliation, StablecoinDepositMemoReconciliation } from "./payout-and-deposit-matching";

import { StablecoinBridgeReconciliation, StablecoinSubscriptionCancelRenewal } from "./bridge-and-renewal";

import { StablecoinPayoutReturnedAfterCompletion, StablecoinExpiredCheckoutLatePayment } from "./returns-and-expired-checkout";

export const INSIGHT_BODIES: Record<string, ComponentType> = {
  "stablecoin-payout-returned-after-completion": StablecoinPayoutReturnedAfterCompletion,
  "stablecoin-expired-checkout-late-payment": StablecoinExpiredCheckoutLatePayment,
  "stablecoin-bridge-reconciliation": StablecoinBridgeReconciliation,
  "stablecoin-subscription-cancel-renewal": StablecoinSubscriptionCancelRenewal,
  "stablecoin-batch-payout-reconciliation": StablecoinBatchPayoutReconciliation,
  "stablecoin-deposit-memo-reconciliation": StablecoinDepositMemoReconciliation,
  "stablecoin-settlement-bank-reconciliation": StablecoinSettlementBankReconciliation,
  "repair-stablecoin-payment-integration": RepairStablecoinPaymentIntegration,
  "stablecoin-month-end-reconciliation": StablecoinMonthEndExceptions,
  "stablecoin-partial-overpayment-refunds": StablecoinPartialOverpayment,
  "usdc-payment-confirmed-invoice-unpaid": UsdcPaymentConfirmedInvoiceUnpaid,
  "prepare-crypto-transaction-records-accountant": PrepareCryptoTransactionRecordsAccountant,
  // ── Hub articles ────────────────────────────────────────────────────────────
  "scope-a-web3-product-before-spending-money": ScopeAWeb3ProductBeforeSpendingMoney,
  "why-a-web3-prototype-can-fail": WhyAWeb3PrototypeCanFail,
  "use-ai-without-blindly-trusting-it": UseAiWithoutBlindlyTrustingIt,
  "what-i-learned-shipping-seven-web3-mvps-solo": WhatILearnedShippingSevenWeb3MvpsSolo,

  // ── Definitional posts ──────────────────────────────────────────────────────
  "what-is-an-ai-agent-in-web3": WhatIsAnAiAgentInWeb3,
  "what-is-a-web3-mvp": WhatIsAWeb3Mvp,
  "what-is-a-product-discovery-sprint": WhatIsAProductDiscoverySprint,
  "what-is-wallet-intelligence": WhatIsWalletIntelligence,

  // ── Commercial-intent posts ─────────────────────────────────────────────────
  "how-much-does-a-web3-mvp-cost": HowMuchDoesAWeb3MvpCost,
  "web3-agency-vs-freelancer": Web3AgencyVsFreelancer,
  "do-i-need-a-smart-contract-audit": DoINeedASmartContractAudit,
  "how-to-evaluate-a-web3-developer": HowToEvaluateAWeb3Developer,

  // ── 18 Editorial Articles (AEO/GEO library) ─────────────────────────────
  "web3-telegram-community-automation": Web3TelegramCommunityAutomation,
  "dao-operations-automation": DaoOperationsAutomation,
  "dao-treasury-monitoring-dashboard": DaoTreasuryMonitoringDashboard,
  "ai-agents-for-web3-protocols": AiAgentsForWeb3Protocols,
  "web3-community-support-agent": Web3CommunitySupportAgent,
  "solana-program-monitoring-telegram-alerts": SolanaProgramMonitoringTelegramAlerts,
  "custom-web3-protocol-dashboard-metrics": CustomWeb3ProtocolDashboardMetrics,
  "hire-web3-ai-agent-developer": HireWeb3AiAgentDeveloper,
  "custom-solana-app-development": CustomSolanaAppDevelopment,
  "dao-build-vs-buy-operations-software": DaoBuildVsBuyOperationsSoftware,
  "monitor-evm-wallet-activity-risk-reports": MonitorEvmWalletActivityRiskReports,
  "web3-ai-agent-api-telegram-integration": Web3AiAgentApiTelegramIntegration,
  "custom-web3-product-development-requirements": CustomWeb3ProductDevelopmentRequirements,
  "dao-treasury-reporting-ai-automation": DaoTreasuryReportingAiAutomation,
  "solana-wallet-intelligence-dashboard": SolanaWalletIntelligenceDashboard,
  "web3-community-support-agent-onchain-context": Web3CommunitySupportAgentOnchainContext,
  "connect-solana-program-dashboard-telegram-alerts": ConnectSolanaProgramDashboardTelegramAlerts,
  "custom-web3-development-costs-scope": CustomWeb3DevelopmentCostsScope,
};

/** Slugs in publication order, newest first. Used by the insights index and nav. */
export const INSIGHT_SLUGS = Object.keys(INSIGHT_BODIES);

export function hasInsightBody(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(INSIGHT_BODIES, slug);
}
