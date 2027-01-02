import { Link } from "wouter";

/**
 * Article 1: How to Automate a Web3 Telegram Community Without Letting an AI Agent Ban Real Members
 * Slug: web3-telegram-community-automation
 */
export function Web3TelegramCommunityAutomation() {
  return (
    <>
      <p>
        At 3:14 AM on a Tuesday, a founder woke up to 47 unread Telegram notifications and three direct
        messages on Discord from core contributors asking why they had just been kicked from the main
        discussion group. An autonomous AI moderation bot, installed two days earlier with unrestricted
        administrator privileges, had detected a GitHub pull request link containing a testnet smart
        contract address. The model scored the hex string as an unverified token drainer and permanently
        banned the very engineers building the protocol.
      </p>
      <p>
        This failure is not rare. A busy Web3 Telegram group receives hundreds of messages while human
        moderators sleep. Phishing domains, fake support impersonators, seed phrase harvest bots, and
        launch-day spam can overwhelm a community in minutes. Automation is necessary, but handing an LLM
        unrestricted moderator authority creates a severe operational risk: it makes confident mistakes at
        community scale.
      </p>

      <h2>Start with actions and blast radius, not model prompts</h2>
      <p>
        The most common architectural mistake teams make is treating the bot as an intelligent person
        sitting in the chat with full admin rights. They write an extensive system prompt instructing the
        model to "protect the group and ban scammers", and then wonder why real community members get
        purged when quoting a scammer to report them.
      </p>
      <p>
        Reliable community engineering begins by mapping recurring operational tasks to deterministic
        blast radiuses:
      </p>
      <ul>
        <li>
          <strong>Known malicious domain detection:</strong> Matching incoming URLs against curated blacklists
          or fresh domain regex patterns. This requires zero AI reasoning and should execute deterministically.
        </li>
        <li>
          <strong>Impersonation heuristics:</strong> Spotting accounts copying admin display names, avatars,
          or using unicode lookalike characters.
        </li>
        <li>
          <strong>Repetitive documentation queries:</strong> Answering FAQ questions using grounded retrieval
          against official documentation rather than generative free-wheeling.
        </li>
        <li>
          <strong>Ambiguous or high-context messages:</strong> Quoted scam warnings, sarcasm, technical debates,
          or edge-case language. These must create review items for human moderators, never instant bans.
        </li>
      </ul>

      <h2>The four-level moderation ladder</h2>
      <p>
        To prevent false positives from alienating genuine members, we structure community bots around a
        strict four-tier escalation ladder:
      </p>
      <div className="my-6 rounded-lg border border-border bg-card p-5 font-mono text-sm leading-relaxed text-foreground/90 overflow-x-auto">
        <p className="font-semibold text-primary mb-2">MODERATION ESCALATION PIPELINE</p>
        <p>Level 1 (Allow): Standard user discussion. Low confidence scores trigger no visible action.</p>
        <p>Level 2 (Nudge): The bot replies privately or inline with a reminder of community safety rules.</p>
        <p>Level 3 (Queue): Suspicious messages are temporarily hidden; full context is dispatched to a private mod channel.</p>
        <p>Level 4 (Enforce): Instant restriction or ban applied ONLY on deterministic matches (known drainer hashes, exact blacklist URLs).</p>
      </div>
      <p>
        The confidence threshold required to post a helpful documentation link is vastly different from
        the confidence required to revoke a community member access. Never conflate the two inside a single
        prompt.
      </p>

      <h2>Enforcing the principle of least privilege in Telegram bots</h2>
      <p>
        Telegram bot API settings allow fine-grained permission toggles. When configuring your bot through
        BotFather, restrict its administrative rights to the bare minimum required for message deletion and
        temporary read-only restrictions. Never grant permissions to change group info, pin messages, or
        manage voice chats unless the bot is specifically designed for that exact role.
      </p>
      <p>
        Furthermore, implement an audit log database. Every automated action must log the message text,
        sender ID, trigger classifier, timestamp, and a one-click reversal button inside the private
        moderator review channel. When a false positive inevitably occurs, a human moderator can reverse it
        in two seconds from their phone.
      </p>

      <h2>The Web3 Wizard architectural recommendation</h2>
      <p>
        In the original Telegram experiment{" "}
        <Link href="/work/valor" className="inline-link">
          Valor
        </Link>
        , the design explored separating message intake, classification and execution. That version
        is retired; current Valor is a human-reviewed reward closeout desk. For Telegram automation,
        use deterministic rules for security boundaries and AI for language interpretation.
      </p>
      <p>
        If your protocol or community is drowning in spam or dealing with fragile bot setups, you can either
        re-architect your bot using this four-tier ladder, or let{" "}
        <Link href="/services/web3-mvp-development" className="inline-link">
          The Web3 Wizard build a custom community automation system
        </Link>{" "}
        tailored to your exact governance needs.
      </p>
    </>
  );
}

/**
 * Article 5: How to Build a Web3 Community Support Agent That Answers From Approved Documentation
 * Slug: web3-community-support-agent
 */
export function Web3CommunitySupportAgent() {
  return (
    <>
      <p>
        A member joined a DeFi protocol Discord server and asked: "How do I claim my unvested staking
        rewards after the migration?" The team was offline, but a generic AI support bot stepped in.
        Instead of pointing to the approved migration guide, the model hallucinated a plausible answer,
        instructing the user to send a 0 ETH transaction to an unverified helper contract mentioned in an
        outdated forum post. The user lost their gas and panicked, flooding Twitter with scam accusations.
      </p>
      <p>
        The danger of AI support in Web3 is fundamentally different from traditional SaaS. In Web3, a wrong
        answer does not just result in a confused customer; it can result in drained wallets, irreversible on-chain
        transactions, and severe reputational damage.
      </p>

      <h2>Why naive LLM support bots fail in Web3</h2>
      <p>
        Most off-the-shelf "AI customer support" tools simply scrape your documentation website, dump raw
        chunks into a vector database, and prompt an LLM to "answer questions helpfully". This breaks in
        production because:
      </p>
      <ul>
        <li>
          <strong>Outdated documentation chunks:</strong> If a testnet tutorial from six months ago still lives in
          your docs, the vector search will retrieve it alongside mainnet guides.
        </li>
        <li>
          <strong>Unbounded confidence:</strong> Standard LLMs are trained to be helpful, meaning they will
          confidently synthesize an answer even when the provided documentation lacks the specific detail.
        </li>
        <li>
          <strong>Zero transaction awareness:</strong> The bot cannot verify whether an address or contract is
          legitimate, leading it to treat user-submitted addresses as truth.
        </li>
      </ul>

      <h2>A deterministic RAG architecture for Web3 support</h2>
      <p>
        To make an AI support agent safe for Web3, we build it with strict verification constraints:
      </p>
      <div className="my-6 rounded-lg border border-border bg-card p-5 font-mono text-sm leading-relaxed text-foreground/90 overflow-x-auto">
        <p className="font-semibold text-primary mb-2">VERIFIED RAG INGESTION PIPELINE</p>
        <p>1. Ingestion: Only parse version-controlled Markdown from the official Git repository.</p>
        <p>2. Hash Verification: Store a cryptographic hash of each document chunk to verify freshness.</p>
        <p>3. Hard Boundaries: If semantic similarity is below 0.82, force an explicit "I do not know" fallback.</p>
        <p>4. Source Attribution: Every single answer MUST provide direct markdown links to official docs.</p>
      </div>

      <h2>Handling uncertainty and moderator escalation</h2>
      <p>
        An AI agent in Web3 should never attempt to guess. When a question touches private keys, seed
        phrases, wallet recovery, or disputed balances, the agent must execute an immediate circuit breaker.
        It posts an explicit warning reminding the user that official admins will never DM first, and
        dispatches a structured support ticket to your internal team channel.
      </p>
      <p>
        By treating the agent as a triage filter rather than an autonomous authority, your human team spends
        their time solving complex user edge cases while the bot handles the 80% of repetitive questions
        with mathematically grounded accuracy.
      </p>

      <h2>Explore the architecture</h2>
      <p>
        For deeper insights into safe agent boundaries, read our guide on{" "}
        <Link href="/insights/ai-agents-for-web3-protocols" className="inline-link">
          AI agents for Web3 protocols
        </Link>{" "}
        or examine our{" "}
        <Link href="/services/ai-agent-solana-engineering" className="inline-link">
          AI agent engineering sprints
        </Link>{" "}
        to deploy a verified support system for your community.
      </p>
    </>
  );
}

/**
 * Article 12: How to Build an AI Agent That Connects Web3 APIs, Telegram and Internal Operations
 * Slug: web3-ai-agent-api-telegram-integration
 */
export function Web3AiAgentApiTelegramIntegration() {
  return (
    <>
      <p>
        Connecting an LLM to a Telegram interface and giving it access to internal Web3 APIs sounds
        straightforward until your webhook receives 12,000 rapid requests in forty minutes, exhaustion of
        your OpenAI API quota, and a crashing Node process that locks your team out of on-chain operations.
      </p>
      <p>
        Building a production-ready AI agent that bridges Telegram, on-chain RPCs, and internal protocol
        dashboards requires treating the agent not as a chatbot, but as an orchestrated API gateway with
        strict rate limiting, authentication, and execution isolation.
      </p>

      <h2>The three core failure modes of Web3 Telegram agents</h2>
      <p>
        When teams attempt to wire up Telegram agents using naive Python scripts or unmanaged serverless
        functions, they reliably hit three walls:
      </p>
      <ul>
        <li>
          <strong>Webhook spoofing and lack of signature verification:</strong> Anyone discovering your webhook URL
          can send fake Telegram payload updates, triggering expensive LLM completions and internal database reads.
        </li>
        <li>
          <strong>RPC timeouts and unhandled network lag:</strong> Blockchain RPC calls frequently take 2 to 5
          seconds to return during network congestion. If your agent awaits RPC responses synchronously inside
          the Telegram polling loop, the entire interface freezes.
        </li>
        <li>
          <strong>Unbounded tool execution:</strong> If the model has access to functions that execute state
          changes without approval hurdles, a crafted prompt injection can trigger unauthorized operations.
        </li>
      </ul>

      <h2>The secure gateway architecture</h2>
      <div className="my-6 rounded-lg border border-border bg-card p-5 font-mono text-sm leading-relaxed text-foreground/90 overflow-x-auto">
        <p className="font-semibold text-primary mb-2">ISOLATED AGENT GATEWAY TOPOLOGY</p>
        <p>Telegram Webhook -&gt; Secret Token Verification -&gt; Redis Token Bucket Rate Limiter</p>
        <p>  -&gt; Async Job Queue (BullMQ) -&gt; Worker Process</p>
        <p>    -&gt; Read-Only Blockchain Tool Registry (RPC / Indexer)</p>
        <p>    -&gt; Sandboxed LLM Reasoning -&gt; Formatted Telegram Response Dispatch</p>
      </div>

      <h2>Implementing deterministic tool boundaries</h2>
      <p>
        Every tool provided to the agent must have a strict JSON schema and execute through a read-only
        database user or a view-only RPC provider. When an action requires state modification (such as
        updating a whitelist or queueing a payout), the agent must generate a pending proposal object that
        requires a cryptographic signature or authorized moderator button click inside Telegram.
      </p>
      <p>
        This architecture ensures that even if an attacker manages to bypass prompt sanitization, the
        underlying execution layer rejects any unauthorized state changes at the protocol level.
      </p>

      <h2>Next steps for your protocol</h2>
      <p>
        Learn more about structuring least-privilege agent access layers in our breakdown of{" "}
        <Link href="/work/agenthub" className="inline-link">
          AgentHub
        </Link>
        , or contact{" "}
        <Link href="/services/web3-mvp-development" className="inline-link">
          The Web3 Wizard
        </Link>{" "}
        to build your custom Telegram operations agent.
      </p>
    </>
  );
}

/**
 * Article 16: Web3 Community Support Agents: Connecting FAQs, On-Chain Data and Moderator Escalation
 * Slug: web3-community-support-agent-onchain-context
 */
export function Web3CommunitySupportAgentOnchainContext() {
  return (
    <>
      <p>
        "I submitted my bridge transaction three hours ago and my funds still haven't arrived. Did I get
        drained?" This is the single most common panic message in any cross-chain or protocol community.
        A standard FAQ bot replies with: "Please check our bridging documentation at docs.protocol.xyz."
        The user gets frustrated, assumes the team is ignoring them, and starts warning others in public chats.
      </p>
      <p>
        The solution is not to hire more moderators to copy-paste block explorer links. The solution is
        equipping your support agent with real-time on-chain context while keeping strict guardrails around
        its authority.
      </p>

      <h2>Giving the agent eyes on the blockchain</h2>
      <p>
        By connecting your support agent to verified RPC endpoints and indexers, it can parse user-supplied
        transaction hashes or public wallet addresses and provide immediate, comforting clarity:
      </p>
      <div className="my-6 rounded-lg border border-border bg-card p-5 font-mono text-sm leading-relaxed text-foreground/90 overflow-x-auto">
        <p className="font-semibold text-primary mb-2">ON-CHAIN CONTEXT LOOKUP FLOW</p>
        <p>User Question + Tx Hash -&gt; Regex Extract 0x... / Base58 String</p>
        <p>  -&gt; RPC Receipt Query: Status = Confirmed, Block Confirmations = 14/32</p>
        <p>  -&gt; Agent Formulates Plain Language Response: "Your transaction succeeded on Ethereum and is waiting for 18 more confirmations on the bridge relayer."</p>
      </div>

      <h2>Security guardrails for on-chain lookups</h2>
      <p>
        While reading public blockchain data is safe, handling user inquiries carries social engineering risks:
      </p>
      <ul>
        <li>
          <strong>Never accept private keys:</strong> Regex filters must immediately scrub any 64-character hex
          string or 12/24-word seed phrase submitted by a user, warn them instantly, and delete the message.
        </li>
        <li>
          <strong>Read-only RPCs:</strong> The support bot backend must run on an isolated node with zero
          signing keys configured in its environment.
        </li>
        <li>
          <strong>Human escalation path:</strong> If the on-chain query returns a reverted transaction or an
          unrecognized contract interaction, the bot must seamlessly route the conversation to a dedicated
          moderator ticket.
        </li>
      </ul>

      <h2>Operational relief for Web3 teams</h2>
      <p>
        Combining documentation retrieval with live on-chain inspection resolves up to 75% of incoming
        community tickets instantly, providing peace of mind to users while saving your core team dozens of
        hours every week.
      </p>
      <p>
        Explore how we design on-chain intelligence systems in our{" "}
        <Link href="/work/walletlens" className="inline-link">
          WalletLens project narrative
        </Link>
        , or read our guide on{" "}
        <Link href="/insights/web3-community-support-agent" className="inline-link">
          building documentation-grounded support agents
        </Link>
        .
      </p>
    </>
  );
}
