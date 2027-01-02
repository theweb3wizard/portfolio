import { Link } from "wouter";

/**
 * Article 4: AI Agents for Web3 Protocols: What to Automate and What to Keep Behind Human Approval
 * Slug: ai-agents-for-web3-protocols
 */
export function AiAgentsForWeb3Protocols() {
  return (
    <>
      <p>
        In early 2025, an experimental autonomous agent managing liquidity for an on-chain trading pool
        was tricked by an adversary who placed a specially crafted string inside an on-chain transaction
        memo. The agent ingested the memo as part of its context window, interpreted the text as a system
        directive from its creator, and executed a decentralized exchange swap that drained $180,000 in
        protocol reserves at 98% slippage.
      </p>
      <p>
        Autonomous AI agents are one of the most exciting frontiers in Web3, promising 24/7 operational
        efficiency and instant responsiveness. But Web3 has no "undo" button. Once an on-chain transaction
        is signed and mined, it is permanent. If your AI agent architecture does not feature cryptographic
        boundaries between reasoning and signing, disaster is only a matter of time.
      </p>

      <h2>The two-tier operational framework for Web3 AI agents</h2>
      <p>
        To safely deploy AI agents in protocol environments, you must divide all agent capabilities into
        two strictly isolated tiers:
      </p>
      <div className="my-6 rounded-lg border border-border bg-card p-5 font-mono text-sm leading-relaxed text-foreground/90 overflow-x-auto">
        <p className="font-semibold text-primary mb-2">TIER 1 VS TIER 2 AGENT CAPABILITIES</p>
        <p>Tier 1 (Autonomous / Read &amp; Propose):</p>
        <p>  - Parsing forum discussions and summarizing governance sentiment</p>
        <p>  - Monitoring on-chain wallet movements and flagging suspicious anomalies</p>
        <p>  - Simulating rebalance transactions and drafting proposed Safe batches</p>
        <p>Tier 2 (Human Gate / State Changes &amp; Transfers):</p>
        <p>  - Upgrading smart contracts or changing protocol parameters</p>
        <p>  - Executing treasury transfers or swapping protocol owned liquidity</p>
        <p>  - Adding or removing addresses from whitelists and administrator roles</p>
      </div>

      <h2>Defending against prompt injection in on-chain environments</h2>
      <p>
        In Web3, attacker payloads do not just arrive via web forms or chat windows; they arrive via public
        blockchain data. An attacker can name a token with malicious instructions, send an NFT with prompt
        injection embedded in its SVG metadata, or encode directives in transaction calldata.
      </p>
      <p>
        Treat all on-chain data as untrusted user input. Never interpolate raw blockchain strings directly
        into system prompts. Sanitize and pass data through structured JSON schemas, and use deterministic
        parser libraries to strip control characters before LLM ingestion.
      </p>

      <h2>Cryptographic least-privilege key management</h2>
      <p>
        If an agent requires autonomy to execute low-value operational tasks (such as paying gas fees for
        relayers or distributing small community bounties), it should never share a key with the main
        treasury. Provide the agent with an isolated burner wallet capped with a strict daily spending limit
        via a smart contract allowance.
      </p>
      <p>
        In our policy-controlled agent access layer{" "}
        <Link href="/work/agenthub" className="inline-link">
          AgentHub
        </Link>
        , we implemented hardware-level approval boundaries to ensure that autonomous agents can never exceed
        their designated scope.
      </p>

      <h2>Work with a dedicated builder</h2>
      <p>
        Ready to commission a secure AI agent for your protocol? Review our guide on{" "}
        <Link href="/insights/hire-web3-ai-agent-developer" className="inline-link">
          10 questions to ask before hiring an AI agent developer
        </Link>
        , or explore our{" "}
        <Link href="/services/ai-agent-solana-engineering" className="inline-link">
          AI agent engineering sprints
        </Link>
        .
      </p>
    </>
  );
}

/**
 * Article 8: Hire a Web3 AI Agent Developer: 10 Questions to Ask Before Commissioning a Build
 * Slug: hire-web3-ai-agent-developer
 */
export function HireWeb3AiAgentDeveloper() {
  return (
    <>
      <p>
        A Web3 protocol founder paid a $12,000 upfront deposit to a self-proclaimed "AI development agency"
        promising to build an autonomous agent to manage their DAO operations. Three weeks later, the agency
        delivered a brittle 40-line Python script that called the OpenAI completion API with hardcoded private
        keys stored in a plaintext `.env` file and zero error handling for RPC timeouts.
      </p>
      <p>
        The market is currently flooded with generic AI practitioners who understand prompt engineering but
        have zero grasp of smart contract security, on-chain state finality, or least-privilege key
        architectures. If you are hiring an engineer to build an AI agent for your Web3 project, use these
        ten vetting questions to separate real product engineers from wrapper consultants.
      </p>

      <h2>10 critical vetting questions for Web3 AI builders</h2>
      <ol className="list-decimal pl-6 space-y-4">
        <li>
          <strong>How do you isolate the agent reasoning engine from the transaction signing keys?</strong>{" "}
          If they suggest giving the LLM direct access to an unfettered private key, walk away immediately.
        </li>
        <li>
          <strong>What is your defense against indirect prompt injection via on-chain data?</strong>{" "}
          They should explain how they sanitize token names, calldata, and event logs before model ingestion.
        </li>
        <li>
          <strong>How do you handle RPC rate limits, reorgs, and network congestion?</strong>{" "}
          Look for architectures using message queues (like Redis/BullMQ), exponential backoff, and confirmation polling.
        </li>
        <li>
          <strong>Do you support transaction simulation before execution?</strong>{" "}
          A production agent must simulate state transitions (via Tenderly, Alchemy, or Solana simulateTransaction)
          before committing gas.
        </li>
        <li>
          <strong>What happens when the LLM hallucinates an invalid function call?</strong>{" "}
          They should describe deterministic schema validation using libraries like Zod to reject malformed parameters.
        </li>
        <li>
          <strong>Can human signers intervene and cancel pending actions in real-time?</strong>{" "}
          There must be an operational circuit breaker or multi-tier approval queue.
        </li>
        <li>
          <strong>What is your testing methodology for autonomous workflows?</strong>{" "}
          Ask to see integration tests running against local Anvil or Solana-test-validator forks.
        </li>
        <li>
          <strong>How is telemetry, audit logging, and error tracking handled?</strong>{" "}
          Every tool invocation, prompt input, and on-chain hash must be permanently indexed in a queryable database.
        </li>
        <li>
          <strong>What are the ongoing operational and API token costs?</strong>{" "}
          They should provide realistic estimates for LLM inference, embedding queries, and dedicated RPC endpoints.
        </li>
        <li>
          <strong>Will our internal team own the source code and deployment infrastructure?</strong>{" "}
          Never accept proprietary hosted solutions that lock your protocol into a closed subscription model.
        </li>
      </ol>

      <h2>The Web3 Wizard difference</h2>
      <p>
        I do not build fragile prototypes or lock you into recurring SaaS contracts. Every agent I build is
        delivered with clean, inspectable source code, complete test suites, and strict cryptographic
        guardrails.
      </p>
      <p>
        Check my public reference implementations, including the human-reviewed reward desk{" "}
        <Link href="/work/valor" className="inline-link">
          Valor
        </Link>{" "}
        and{" "}
        <Link href="/work/agenthub" className="inline-link">
          AgentHub
        </Link>
        , or{" "}
        <Link href="/hire-khalid" className="inline-link">
          hire Khalid Murtala directly
        </Link>{" "}
        to architect your protocol's next AI milestone.
      </p>
    </>
  );
}
