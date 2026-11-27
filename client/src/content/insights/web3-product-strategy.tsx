import { Link } from "wouter";

/**
 * Article 7: Custom Web3 Protocol Dashboards: What to Track Beyond TVL and Token Price
 * Slug: custom-web3-protocol-dashboard-metrics
 */
export function CustomWeb3ProtocolDashboardMetrics() {
  return (
    <>
      <p>
        A decentralized lending protocol proudly displayed "$120M in Total Value Locked" on its homepage.
        Venture capitalists praised the growth, and the community celebrated. But beneath the surface,
        85% of that capital was deposited by just three mercenary yield farming accounts recycling borrowed
        funds to maximize token reward emissions. The moment incentive rewards dropped, all three accounts
        withdrew their capital within four hours, collapsing protocol TVL to $18M and triggering massive
        slippage for retail borrowers.
      </p>
      <p>
        Total Value Locked (TVL) and secondary market token price are the two most vanity-ridden metrics in
        the entire Web3 industry. They tell you almost nothing about product durability, user retention, or
        operational health. A custom protocol dashboard must measure what actually keeps a Web3 business alive.
      </p>

      <h2>Five vital metrics every protocol should track</h2>
      <p>
        When designing internal analytics for your core team and stakeholders, prioritize these five
        fundamental indicators:
      </p>
      <ul>
        <li>
          <strong>Organic vs. Subsidized Volume:</strong> Calculating how much transaction volume continues to
          occur when token incentives are removed from the equation.
        </li>
        <li>
          <strong>Liquidity Concentration (Herfindahl-Hirschman Index):</strong> Measuring the distribution of
          liquidity across deposit addresses. A protocol with 1,000 distinct depositors is infinitely more
          resilient than one dependent on three whales.
        </li>
        <li>
          <strong>Protocol Revenue vs. Token Emissions:</strong> The true test of sustainability. If you emit
          $100,000 in governance tokens to earn $12,000 in protocol fees, your business model is bleeding runway.
        </li>
        <li>
          <strong>Cohort Retention and Repeat Interactions:</strong> How many unique wallets that interacted with
          your smart contracts in month one return in month two, three, and six?
        </li>
        <li>
          <strong>Contract Invariant and Collateral Health:</strong> Real-time tracking of bad debt, liquidations,
          and buffer margins across volatile market swings.
        </li>
      </ul>

      <h2>Turning complex data into executive clarity</h2>
      <p>
        A great protocol dashboard does not dump raw SQL queries onto an unreadable screen. It synthesizes
        on-chain events into visual trendlines that let founders make immediate roadmap decisions.
      </p>
      <p>
        Learn how we build focused data systems in our guide on{" "}
        <Link href="/insights/dao-treasury-monitoring-dashboard" className="inline-link">
          DAO treasury monitoring dashboards
        </Link>
        , or work with{" "}
        <Link href="/services/web3-mvp-development" className="inline-link">
          The Web3 Wizard
        </Link>{" "}
        to build a bespoke intelligence suite for your protocol.
      </p>
    </>
  );
}

/**
 * Article 11: How to Monitor EVM Wallet Activity and Generate Actionable Risk Reports
 * Slug: monitor-evm-wallet-activity-risk-reports
 */
export function MonitorEvmWalletActivityRiskReports() {
  return (
    <>
      <p>
        A multisig signer for a gaming DAO received a notification on their hardware wallet requesting an
        `eth_sign` signature to verify community membership on an external website. It seemed routine, but the
        hex payload was actually a malicious Permit2 approval granting infinite USDC allowances to an
        unverified drainer contract. Within three blocks, the multisig reserve was emptied.
      </p>
      <p>
        Monitoring EVM wallet activity is no longer just about tracking ether balances. Modern exploits
        exploit complex token approvals, unverified proxy upgrades, and off-chain signature permits. Here is
        how to build an on-chain monitoring daemon that decodes transactions and outputs clear risk reports.
      </p>

      <h2>The three layers of EVM transaction risk</h2>
      <p>
        When monitoring critical wallets (multisigs, treasuries, admin keys), analyze every transaction
        across three specific vectors:
      </p>
      <ul>
        <li>
          <strong>Token Approvals and Allowances:</strong> Inspecting `approve(address,uint256)` and `increaseAllowance`
          calls. Any approval granting infinite (`type(uint256).max`) allowance to a recently deployed or unverified
          contract must trigger an instant high-priority alert.
        </li>
        <li>
          <strong>Off-Chain Permit Signatures:</strong> Decoding EIP-2612 and Permit2 message hashes before
          they are submitted to the mempool.
        </li>
        <li>
          <strong>Contract Verification and Age:</strong> Cross-referencing destination contract addresses
          against Etherscan or Sourcify to verify that the bytecode is verified and has an established transaction history.
        </li>
      </ul>

      <h2>Architecture: from RPC events to automated PDF reports</h2>
      <div className="my-6 rounded-lg border border-border bg-card p-5 font-mono text-sm leading-relaxed text-foreground/90 overflow-x-auto">
        <p className="font-semibold text-primary mb-2">EVM WALLET RISK INGESTION PIPELINE</p>
        <p>EVM Node WebSocket (eth_subscribe: newHeads / logs)</p>
        <p>  -&gt; 4-Byte Function Selector Decoder (Decoding Calldata into Human-Readable Actions)</p>
        <p>  -&gt; Risk Scoring Matrix (Scoring Contract Age, Allowances, and Value Transferred)</p>
        <p>  -&gt; Markdown &amp; PDF Report Generator -&gt; Dispatched to Governance Team</p>
      </div>

      <h2>Explore our working implementation</h2>
      <p>
        We engineered these exact behavioural risk heuristics into{" "}
        <Link href="/work/walletlens" className="inline-link">
          WalletLens
        </Link>
        , our EVM wallet intelligence tool that translates complex on-chain history into plain language risk
        assessments.
      </p>
      <p>
        To build custom wallet monitoring for your team, explore our{" "}
        <Link href="/services/ai-agent-solana-engineering" className="inline-link">
          engineering sprints
        </Link>
        .
      </p>
    </>
  );
}

/**
 * Article 13: Custom Web3 Product Development: From a Founder's Requirements to a Working Application
 * Slug: custom-web3-product-development-requirements
 */
export function CustomWeb3ProductDevelopmentRequirements() {
  return (
    <>
      <p>
        A founder approached an agency with a one-page document describing their vision: "Build an OpenSea
        for real-world assets with AI-powered appraisal." Six months and $65,000 later, the agency delivered
        a visually impressive frontend that could not handle smart contract re-entrancy, had zero error
        handling for failed wallet signatures, and failed to specify how real-world property titles were
        legally linked to on-chain tokens. The project was scrapped before launch.
      </p>
      <p>
        The gap between a high-level Web3 vision and a working, launch-ready application is massive. In
        Web3, ambiguous requirements lead directly to catastrophic security flaws, burned capital, and
        infuriating delays.
      </p>

      <h2>The five essential components of a build-ready Web3 specification</h2>
      <p>
        Before writing a single line of smart contract or frontend code, every successful Web3 build must
        document:
      </p>
      <ol className="list-decimal pl-6 space-y-4">
        <li>
          <strong>User Actors and Permission Matrices:</strong> Explicitly defining who can trigger what.
          What can a guest wallet do? What requires a token-holder signature? What is strictly reserved for
          multisig administrators?
        </li>
        <li>
          <strong>On-Chain vs. Off-Chain Separation:</strong> Putting every piece of data on-chain is slow,
          expensive, and unnecessary. Keep critical ownership, settlement, and verification on-chain; keep
          user profiles, metadata caching, and search indexing off-chain.
        </li>
        <li>
          <strong>Failure Paths and Edge-Case Handling:</strong> What happens when a user rejects a wallet
          signature? What happens if gas prices spike 10x mid-transaction? What if an RPC endpoint drops?
        </li>
        <li>
          <strong>State Machine Logic:</strong> Mapping the exact lifecycle of every asset, escrow, or order
          using deterministic state transitions.
        </li>
        <li>
          <strong>Measurable Acceptance Criteria:</strong> Clear, unambiguous tests that prove a feature works
          before payment is released.
        </li>
      </ol>

      <h2>The Web3 Wizard Product Discovery Sprint</h2>
      <p>
        To protect founders from burning runway on vague specifications, I offer a focused{" "}
        <Link href="/services/product-discovery" className="inline-link">
          Product Discovery Sprint
        </Link>
        . In two weeks, we turn your raw concept into an ironclad technical blueprint, complete with system
        architecture diagrams, smart contract interface schemas, and a prioritized MVP scope.
      </p>
      <p>
        Read our full breakdown on{" "}
        <Link href="/insights/scope-a-web3-product-before-spending-money" className="inline-link">
          how to scope a Web3 MVP before spending money
        </Link>
        , or contact me directly to get started.
      </p>
    </>
  );
}

/**
 * Article 18: Custom Web3 Development Costs: What Changes the Scope and How to Brief a Product Builder
 * Slug: custom-web3-development-costs-scope
 */
export function CustomWeb3DevelopmentCostsScope() {
  return (
    <>
      <p>
        A Web3 founder reached out to three development shops with the exact same project description. The
        first shop quoted $4,000. The second shop quoted $28,000. The third shop quoted $85,000. All three
        claimed to be experts. The founder was left completely bewildered: how could the price for building
        the same application vary by more than twenty times?
      </p>
      <p>
        Web3 development pricing is notoriously opaque. Without a clear understanding of what actually
        drives engineering complexity, founders either underpay for brittle, insecure code, or drastically
        overpay for bloated agency overhead.
      </p>

      <h2>The real drivers of Web3 development cost</h2>
      <p>
        When a senior product builder scopes a Web3 build, four core variables determine the timeline and
        investment:
      </p>
      <ul>
        <li>
          <strong>Smart Contract Risk &amp; Audit Complexity:</strong> A simple token gate or staking contract
          with well-established OpenZeppelin primitives can be deployed in days. A novel algorithmic AMM,
          cross-chain lending vault, or custom Solana Anchor program requires extensive invariant testing,
          gas optimization, and independent security auditing, which easily scales budgets into five figures.
        </li>
        <li>
          <strong>Wallet &amp; Transaction Flow Surface Area:</strong> Supporting desktop browser extensions
          (Metamask, Phantom) is straightforward. Adding seamless mobile wallet connect, account abstraction
          (ERC-4337), session keys, and social logins multiplies frontend testing complexity by three.
        </li>
        <li>
          <strong>Indexing &amp; Real-Time Data Infrastructure:</strong> If your dApp requires querying historical
          blockchain state, tracking live leaderboard positions, or calculating complex financial metrics,
          you must budget for custom indexers, graph nodes, and dedicated RPC infrastructure.
        </li>
        <li>
          <strong>AI Integration &amp; Tool Execution Boundedness:</strong> Integrating AI that merely summarizes
          information is low cost. Integrating autonomous agents that trigger on-chain transactions requires
          isolated security layers, transaction simulation sandboxes, and rate-limited approval queues.
        </li>
      </ul>

      <h2>Fixed-scope sprints vs. endless hourly billing</h2>
      <p>
        Traditional agencies love hourly billing because every unexpected edge case increases their invoice.
        At The Web3 Wizard, I operate on transparent, fixed-price product sprints:
      </p>
      <div className="my-6 rounded-lg border border-border bg-card p-5 font-mono text-sm leading-relaxed text-foreground/90 overflow-x-auto">
        <p className="font-semibold text-primary mb-2">ENGAGEMENT ARCHITECTURE</p>
        <p>1. Product Discovery Sprint ($1,500 - $3,000): 2 weeks to nail scope, architecture, and schemas.</p>
        <p>2. Web3 MVP Build ($5,000 - $12,000): 4 to 6 weeks to ship a working, production-grade application.</p>
        <p>3. AI &amp; Solana Engineering Sprints: Fixed-scope milestones delivered with full source code handover.</p>
      </div>

      <h2>How to prepare an exceptional engineering brief</h2>
      <p>
        To get fast, accurate quotes from top-tier builders, come prepared with your target user definition,
        a list of supported wallets and chains, an explicit list of out-of-scope features, and the single
        metric that defines success.
      </p>
      <p>
        Read our guide on{" "}
        <Link href="/insights/how-much-does-a-web3-mvp-cost" className="inline-link">
          how much a Web3 MVP costs
        </Link>
        , or explore our{" "}
        <Link href="/services" className="inline-link">
          transparent service offerings
        </Link>{" "}
        to get your product built cleanly.
      </p>
    </>
  );
}
