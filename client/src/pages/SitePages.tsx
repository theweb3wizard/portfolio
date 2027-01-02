import { useMemo, useState } from "react";
import { Link, useRoute, useSearch } from "wouter";
import { ArrowUpRight, Check, CheckCircle2, ChevronRight, ExternalLink, FileText, Github, Loader2, Lock, Printer, ShieldCheck, XCircle } from "lucide-react";
import { ButtonLink, Faq, PageFrame, PageHero, ProjectCard, SectionHeading } from "@/components/SiteShell";
import { SERVICE_DEPTH } from "@/content/serviceDepth";
import { SERVICE_FAQS } from "@shared/serviceFaqs";
import { inquiryMessageFits } from "@shared/inquiryMessage";
import { INSIGHT_BODIES } from "@/content/insights";
import { projectNarrative } from "@/content/projectNarratives";
import HeroConsole from "@/components/HeroConsole";
import CountUp from "@/components/CountUp";
import ProjectArt from "@/components/ProjectArt";
import { insights, projects, services } from "@/site";
import {
  CONTACT_EMAIL,
  PRICE_DISCLAIMER,
  engagements,
  getBookingHref,
  getInquiryContext,
  primarySkills,
  socialLinks,
  supportingCapabilities,
} from "@/commercial";
import type { Project } from "@/site";
import { trpc } from "@/lib/trpc";
import { getInquiryFormState, getInquirySubmitA11y, shouldBlockInquirySubmit } from "@/inquiryFormState";

// ─── Homepage ─────────────────────────────────────────────────────────────────

const faqItems = [
  {
    question: "What does The Web3 Wizard do?",
    answer: "The Web3 Wizard Labs is Khalid Murtala's founder-led Web3 financial operations engineering studio. It helps crypto teams reconcile stablecoin payments, repair payment workflows, monitor treasury activity and clean transaction data. AI agents, dApps and custom integrations remain available for scoped builds."
  },
  {
    question: "Who is it for?",
    answer: "Web3 payment businesses, fintech teams, protocols, DAOs and finance or operations teams with a specific payment, reconciliation, treasury or transaction-data problem. Teams needing a focused AI agent or dApp can also discuss a custom build."
  },
  {
    question: "What types of projects do you accept?",
    answer: "Stablecoin payment reconciliation, payment workflow and webhook repair, read-only treasury monitoring and approval workflows, and crypto transaction data cleanup. Custom AI agents, dApps and integrations can be scoped where they solve a defined problem."
  },
  {
    question: "Do you build AI agents?",
    answer: "Yes. AI agent development is a core capability. We have built AI agents for Telegram, Web3 workflows, and autonomous data pipelines. Every agent is built to a clear scope with defined behaviour, zero private-key custody, and documented limitations."
  },
  {
    question: "Do you build Solana and EVM applications?",
    answer: "Yes. Solana and EVM application development are primary technical focuses. The studio has built Solana monitoring tools, EVM wallet intelligence products, and application layers that integrate with both ecosystems."
  },
  {
    question: "Are the portfolio projects client work?",
    answer: "No. The portfolio shows founder-built reference implementations and experiments built directly by Khalid Murtala. Every project is clearly labelled so you can distinguish personal work from future client engagements."
  },
  {
    question: "Do you have client testimonials?",
    answer: "Not yet. The public portfolio consists of products and experiments built directly by Khalid Murtala, clearly labelled as founder-built reference implementations. The Web3 Wizard Labs is now accepting a limited number of tightly scoped deployments for Web3 teams with a specific AI, automation, or on-chain operations problem. Each engagement is scoped clearly, measured against defined acceptance criteria, and documented transparently."
  },
  {
    question: "Do you perform smart-contract audits?",
    answer: "No. The studio does not provide formal smart-contract audits, penetration tests, or security certification. Application-layer reviews and product-layer smart-contract integrations can be discussed for specific engagements."
  },
  {
    question: "Do you use AI to build the products?",
    answer: "Yes. AI helps with research, planning, design, coding, testing, and review. Khalid Murtala directs the work, challenges the output, understands important decisions, tests key behaviour, and remains accountable for what is delivered."
  },
  {
    question: "How does pricing work?",
    answer: "A diagnostic starts from $750 (3–5 days), an implementation sprint from $2,000 (typically 7–10 days), a custom build from $5,000 (typically 3–6 weeks), and a defined-scope monthly retainer from $750/month. The diagnostic is credited toward the related sprint. Scope, price, timeline and acceptance criteria are agreed before work begins."
  },
  {
    question: "What happens after I submit an enquiry?",
    answer: "Khalid Murtala reviews every inquiry personally, typically within two business days, and replies if the project looks like a good fit. If it is not the right fit, he says so clearly. Inquiry data is not stored in a database; it is delivered via Telegram notification."
  },
];

// ─── Shared commercial sections ───────────────────────────────────────────────

export function BookFitCallButton({ variant = "secondary" }: { variant?: "primary" | "secondary" | "text" }) {
  const booking = getBookingHref();
  if (booking.external) {
    return (
      <a href={booking.href} target="_blank" rel="noreferrer" className={`button button-${variant}`} data-track="book-fit-call">
        Book a fit call <ArrowUpRight size={15} />
      </a>
    );
  }
  return <ButtonLink href={booking.href} variant={variant}>Book a fit call</ButtonLink>;
}

export function EngagementsSection() {
  return (
    <section className="section" id="ways-to-work">
      <div className="container">
        <SectionHeading
          eyebrow="WAYS TO WORK TOGETHER"
          title="Four starting points. One fit conversation."
          children="Indicative starting prices, not fixed quotes. Every engagement is scoped and confirmed after a fit conversation."
        />
        <div className="engagement-grid">
          {engagements.map((engagement) => (
            <div className="engagement-card" key={engagement.id}>
              <span className="engagement-index">{engagement.index}</span>
              <h3>{engagement.name}</h3>
              <p className="engagement-tagline">{engagement.tagline}</p>
              <p className="engagement-for"><strong>Who it is for:</strong> {engagement.forWho}</p>
              <div className="engagement-price-row">
                <strong className="engagement-price">{engagement.priceLabel}</strong>
                <span className="engagement-duration">{engagement.duration}</span>
              </div>
              <details className="engagement-details" name="engagement-disclosure">
                <summary>What is delivered ({engagement.deliverables.length})</summary>
                <ul className="engagement-list">
                  {engagement.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
              {engagement.exclusions && engagement.exclusions.length > 0 && (
                <details className="engagement-details" name="engagement-exclusions" style={{ marginTop: 8 }}>
                  <summary style={{ color: "var(--muted)" }}>What is explicitly not included ({engagement.exclusions.length})</summary>
                  <ul className="engagement-list">
                    {engagement.exclusions.map((item) => (
                      <li key={item} style={{ color: "var(--muted)" }}>{item}</li>
                    ))}
                  </ul>
                </details>
              )}
              <div className="engagement-cta">
                <ButtonLink href={`/start?type=${engagement.inquiryType}`}>{engagement.cta}</ButtonLink>
              </div>
            </div>
          ))}
        </div>
        <p className="price-disclaimer">{PRICE_DISCLAIMER}</p>
      </div>
    </section>
  );
}

export function ProblemLedSection() {
  const problems = [
  {
    "title": "Stablecoin payment reconciliation",
    "description": "Match on-chain payments to invoices, flag missing, duplicate or mismatched records, and deliver a traceable reconciliation report for your finance team.",
    "cta": "Discuss payment reconciliation",
    "href": "/start?type=integration-sprint",
    "eyebrow": "RECONCILIATION"
  },
  {
    "title": "Payment workflow and webhook repair",
    "description": "Investigate delayed or missing payment events, broken integrations, duplicate webhooks and unclear payment status. Fix the specific failure and verify the recovery path.",
    "cta": "Discuss payment workflow repair",
    "href": "/start?type=integration-sprint",
    "eyebrow": "PAYMENT RELIABILITY"
  },
  {
    "title": "Treasury monitoring and approvals",
    "description": "Set up read-only wallet and Safe activity monitoring, signer-change alerts or human approval workflows. Your own signers retain control of every transaction.",
    "cta": "Discuss treasury monitoring",
    "href": "/start?type=integration-sprint",
    "eyebrow": "TREASURY CONTROLS"
  },
  {
    "title": "Crypto transaction data cleanup",
    "description": "Normalize wallet and transaction exports, identify unresolved records and prepare traceable CSV or JSON datasets for your internal finance team or external accountant.",
    "cta": "Discuss transaction data",
    "href": "/start?type=integration-sprint",
    "eyebrow": "TRANSACTION DATA"
  }
];

  return (
    <section className="section" id="problems-solved">
      <div className="container">
        <SectionHeading
          eyebrow="WHAT I CAN HELP YOU FIX"
          title="Four ways to make your on-chain financial operations clearer."
          children="Start with the problem your team needs solved. Scope, price and acceptance criteria are agreed before delivery."
        />
        <div className="routing-grid">
          {problems.map((p) => (
            <div className="problem-card" key={p.title}>
              <span className="eyebrow">{p.eyebrow}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div style={{ marginTop: 20 }}>
                <Link href={p.href} className="inline-link">
                  {p.cta} <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="supporting-capabilities" style={{ marginTop: 40 }}>
          <span className="eyebrow">SUPPORTING CAPABILITIES</span>
          <p>{supportingCapabilities.join(" · ")}</p>
          <div style={{ marginTop: 14 }}>
            <a href="https://spellbook.theweb3wizard.xyz" target="_blank" rel="noreferrer" className="inline-link" style={{ color: "var(--gold)" }}>
              Browse pre-configured operational agents on Spellbook ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SpellbookSection() {
  return (
    <section className="section" id="spellbook">
      <div className="container">
        <div className="split-callout">
          <div>
            <SectionHeading
              eyebrow="PRODUCTIZED AI-AGENT MARKETPLACE"
              title="Spellbook: productized AI-agent deployments for Web3 teams"
              children="The Web3 Wizard Labs handles custom AI/Web3 product engineering. Spellbook is its productized marketplace for defined Web3 AI-agent deployments, with scoped delivery, zero private-key custody, documented workflows, and source-code handover for eligible one-off deployments."
            />
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 28 }}>
              <a
                href="https://spellbook.theweb3wizard.xyz"
                target="_blank"
                rel="noreferrer"
                className="button button-primary"
                data-track="spellbook-explore"
              >
                Explore Spellbook <ArrowUpRight size={15} />
              </a>
              <ButtonLink href="/start?type=integration-sprint" variant="secondary">
                Custom agent request
              </ButtonLink>
            </div>
          </div>
          <div className="callout-panel">
            <div className="boundary-list">
              <div className="boundary-item">
                <strong>The Web3 Wizard Labs:</strong> Custom AI/Web3 product engineering studio for bespoke workflows, integrations, and focused MVPs.
              </div>
              <div className="boundary-item">
                <strong>Spellbook:</strong> Productized marketplace for defined Web3 AI-agent deployments with crypto checkout and live milestone delivery.
              </div>
              <div className="boundary-item">
                <strong>Zero Private-Key Custody:</strong> Safe multisig proposals, disposable burner gas allowances, and explicit boundary guardrails.
              </div>
              <div className="boundary-item">
                <strong>Full Source Handover:</strong> Documentation, known limitations, and codebase handover for eligible one-off deployments.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FoundingDeploymentsSection() {
  return (
    <section className="section" id="founding-deployments">
      <div className="container">
        <div className="founding-slots-banner">
          <div className="cohort-badge">Founder-built today · Opening selected deployments</div>
          <h3 style={{ margin: "0 0 12px", fontSize: 24, color: "var(--foreground)" }}>
            Founder-built today. Opening selected deployments.
          </h3>
          <p style={{ margin: "0 0 14px", color: "var(--muted)", maxWidth: "70ch", lineHeight: 1.65 }}>
            The public portfolio consists of products and experiments built directly by Khalid Murtala. They are clearly labelled and are not presented as client work.
          </p>
          <p style={{ margin: "0 0 24px", color: "var(--muted)", maxWidth: "70ch", lineHeight: 1.65 }}>
            The Web3 Wizard Labs is now accepting a limited number of tightly scoped deployments for Web3 teams with a specific AI, automation, or on-chain operations problem. Each engagement is scoped clearly, measured against defined acceptance criteria, and documented transparently.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <ButtonLink href="/start?type=integration-sprint" variant="primary">
              Apply for a founding deployment
            </ButtonLink>
            <ButtonLink href="/trust" variant="secondary">
              Read our security and trust model
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

const proofItems = [
  { title: "Founder-built reference implementations", detail: "Valor, WalletLens, Write3, AgentHub, SolPulse, and OrderFlow. Real shipped code with live public demos and clear boundaries." },
  { title: "Live public demos", detail: "Every featured project has an accessible public interface you can inspect directly in your browser." },
  { title: "Public repositories", detail: "Open-source repositories on GitHub for technical scrutiny. Clean architecture, TypeScript typing, and real tests." },
  { title: "Solana and EVM integrations", detail: "Multi-chain capability across Solana (Helius, Raydium, Pump.fun) and EVM (Ethereum, Polygon, BNB, Arbitrum, Base)." },
  { title: "AI-agent workflows", detail: "Autonomous Telegram and Discord agents, sandboxed intent scoring, rate-limited RPC bridges, and policy-controlled access layers." },
  { title: "Technical documentation and handover patterns", detail: "Every engagement and reference implementation ships with written architecture specs, setup notes, and known limitations." },
];

export function ProofSection() {
  const liveCount = projects.filter((p) => p.liveUrl).length;
  const repoCount = projects.filter((p) => p.repoUrl).length;
  return (
    <section className="section" id="proof">
      <div className="container">
        <SectionHeading
          eyebrow="VERIFIABLE CAPABILITY"
          title="Founder-built work. Verifiable capability."
          children="The public portfolio consists of products and experiments built directly by Khalid Murtala. These projects are clearly labelled and are not presented as client work. They demonstrate practical work across AI agents, Web3 automation, Solana, EVM applications, wallet intelligence, and on-chain workflows."
        />
        <div className="proof-stats" role="list" aria-label="Verifiable portfolio counts">
          <Link href="/work" role="listitem" style={{ display: "block", textDecoration: "none" }} data-track="proof-projects">
            <CountUp value={projects.length} />
            <span>Founder-built reference implementations →</span>
          </Link>
          <Link href="/work" role="listitem" style={{ display: "block", textDecoration: "none" }} data-track="proof-demos">
            <CountUp value={liveCount} />
            <span>Live public demos →</span>
          </Link>
          <a href="https://github.com/theweb3wizard" target="_blank" rel="noreferrer" role="listitem" style={{ display: "block", textDecoration: "none" }} data-track="proof-github">
            <CountUp value={repoCount} />
            <span>Public repositories (GitHub) ↗</span>
          </a>
          <Link href="/work" role="listitem" style={{ display: "block", textDecoration: "none" }} data-track="proof-chains">
            <strong style={{ fontSize: 24, display: "block", color: "var(--foreground)" }}>Solana + EVM</strong>
            <span>Solana, Base, Ethereum, Polygon, BNB, Arbitrum →</span>
          </Link>
        </div>

        <div className="proof-grid" style={{ marginTop: 32 }}>
          {proofItems.map((item) => (
            <div className="proof-item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 32, display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
          <ButtonLink href="/work" variant="primary">Explore the full work</ButtonLink>
          <ButtonLink href="/trust" variant="secondary">Read our security and trust model</ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function CurrentFocusSection() {
  return (
    <section className="section">
      <div className="container split-callout">
        <div>
          <SectionHeading
            eyebrow="CURRENT FOCUS"
            title="Building practical AI-native Web3 products."
            children="Khalid is currently focused on AI agents, wallet intelligence, Web3 operations tools, developer support tools, controlled on-chain workflows, and Solana and EVM integrations, taking on fixed-scope sprints and full product builds for Web3 teams."
          />
        </div>
        <div className="callout-panel">
          <div className="boundary-list">
            <div className="boundary-item">AI agents with defined behaviour and human approval gates.</div>
            <div className="boundary-item">Wallet intelligence and transaction investigation tools.</div>
            <div className="boundary-item">Web3 operations and community automation.</div>
            <div className="boundary-item">Controlled on-chain workflows on Solana and EVM.</div>
          </div>
          <div style={{ marginTop: 25, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <ButtonLink href="/profile" variant="secondary">View profile</ButtonLink>
            <ButtonLink href="/work" variant="text">See the work</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCtaSection() {
  return (
    <section className="cta-section">
      <div className="container">
        <span className="eyebrow">NEXT STEP</span>
        <h2>Have a payment, treasury or data problem that needs a practical fix?</h2>
        <p>
          Tell me where the workflow breaks, what tools you use and what a useful fix would look like.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <ButtonLink href="/start?intent=fit-call">Discuss your workflow</ButtonLink>
          <ButtonLink href="/services" variant="secondary">See services and pricing</ButtonLink>
        </div>
      </div>
    </section>
  );
}

function RelevantProofSection() {
  const proof = [
    { title: "Bursar", detail: "Tempo testnet prototype for invoice and payment receipt verification.", href: "https://github.com/theweb3wizard/Bursar" },
    { title: "Safe & Treasury Sentinel", detail: "Open-source prototype for read-only Safe activity and configuration alerts.", href: "https://github.com/theweb3wizard/safe-treasury-sentinel" },
    { title: "CommunityOS", detail: "Founder-built prototype for operations workflows with human approval and escalation.", href: "https://github.com/theweb3wizard/Community-OS" },
  ];
  return (
    <section className="section" id="relevant-proof">
      <div className="container">
        <SectionHeading eyebrow="TECHNICAL PROOF" title="See how I approach the work." children="These are founder-built prototypes, not client case studies or claimed production customer results." />
        <div className="routing-grid">
          {proof.map((item) => (
            <div className="problem-card" key={item.title}>
              <span className="eyebrow">FOUNDER-BUILT PROTOTYPE</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <a href={item.href} className="inline-link" target="_blank" rel="noreferrer">Inspect the source <ArrowUpRight size={14} /></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <PageFrame>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">NON-CUSTODIAL WEB3 FINANCIAL OPERATIONS</span>
            <h1>Fix failed crypto payments. Keep your on-chain finances in order.</h1>
            <p className="hero-identity">
              Khalid Murtala, founder of The Web3 Wizard Labs. Web3 payment, treasury and data engineering.
            </p>
            <p className="hero-copy">
              I help Web3 businesses reconcile stablecoin payments, repair payment integrations, monitor treasury activity and prepare clean transaction records for their finance teams. No private-key custody.
            </p>
            <div className="hero-actions">
              <ButtonLink href="/start?intent=fit-call">Discuss your workflow</ButtonLink>
              <a
                href="https://spellbook.theweb3wizard.xyz"
                target="_blank"
                rel="noreferrer"
                className="button button-secondary"
                data-track="hero-spellbook"
              >
                Explore Spellbook agents <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="hero-actions hero-tertiary">
              <ButtonLink href="/work" variant="text">
                View founder-built work →
              </ButtonLink>
            </div>
            <p className="availability-badge">
              <span className="availability-dot" aria-hidden="true" />
              Fixed-scope sprints from $2,000 · typically 7–10 days · UTC+1
            </p>
            <p className="hero-note">
              No private-key custody. Integrations with your existing tools are agreed during scoping.
            </p>

            {/* Qualification Strip */}
            <div className="qualification-strip">
              <div className="fit-card">
                <h4><CheckCircle2 size={16} /> Best for teams that need:</h4>
                <ul>
                  <li>Payment matching with clear duplicate, missing-payment and discrepancy checks</li>
                  <li>Clean wallet and transaction records for your finance team or accountant</li>
                  <li>Read-only treasury alerts, human approvals and tested webhook recovery</li>
                  <li>A focused implementation with measurable acceptance criteria</li>
                </ul>
              </div>
              <div className="not-fit-card">
                <h4><XCircle size={16} /> Not a fit if you need:</h4>
                <ul>
                  <li>Signed GAAP/IFRS financial statements or licensed CPA tax filings</li>
                  <li>Formal smart-contract security audits or mathematical certifications</li>
                  <li>A vendor that holds your private keys or acts as a multisig signer</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="hero-visual hero-console-wrap" aria-label="AI-native Web3 product studio composition">
            <HeroConsole />
          </div>
        </div>
      </section>

      {/* Problem-Led Section immediately below hero */}
      <ProblemLedSection />
      <RelevantProofSection />
      <EngagementsSection />

      {/* Relationship with Spellbook */}
      <SpellbookSection />

      {/* Selected work */}
      <section className="section" id="featured-work">
        <div className="container">
          <SectionHeading
            eyebrow="FOUNDER-BUILT WORK"
            title="Real projects. Real code. Clearly labelled."
            children="These are founder-built reference implementations, not client case studies. Each project demonstrates practical capability across AI agents, Solana, EVM applications, and on-chain intelligence."
          />
          <div className="projects-grid">
            {projects.filter((p) => p.featured).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <ButtonLink href="/work" variant="secondary">View all founder-built work</ButtonLink>
          </div>
        </div>
      </section>

      {/* Proof Section */}
      <ProofSection />

      {/* Zero-Client Transparency / Founding Deployments */}
      <FoundingDeploymentsSection />

      {/* Process */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="HOW IT WORKS" title="Understand → Define → Build → Verify → Ship" />
          <div className="process-grid">
            {[
              { n: "01", t: "Understand", p: "Get clear on the problem, user journey, and operational constraints." },
              { n: "02", t: "Define", p: "Scope the smallest useful product. Agree on measurable acceptance criteria." },
              { n: "03", t: "Build", p: "AI-native execution. Fast implementation without compromising security boundaries." },
              { n: "04", t: "Verify", p: "Test edge cases, failure paths, and rate limits. Document known limitations honestly." },
              { n: "05", t: "Ship", p: "Production deployment, comprehensive documentation, and clean source handover." },
            ].map((step) => (
              <div className="process-step" key={step.n}>
                <span className="process-number">{step.n}</span>
                <h3>{step.t}</h3>
                <p>{step.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CurrentFocusSection />

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="FAQ" title="Questions worth answering" align="center" />
          <Faq items={faqItems} />
        </div>
      </section>

      {/* Insights teaser */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="INSIGHTS"
            title="Practical thinking for Web3 founders."
            children="Notes on scoping, shipping, and building Web3 products real users can navigate."
          />
          <div className="insight-grid">
            {insights.slice(0, 3).map((item) => (
              <Link href={`/insights/${item.slug}`} className="insight-card" key={item.slug}>
                <span className="eyebrow">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="inline-link">{item.readingTime} <ArrowUpRight size={14} /></span>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <ButtonLink href="/insights" variant="secondary">Read all insights</ButtonLink>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </PageFrame>
  );
}

function ProblemCard({ title, copy, href, label, eyebrow = "PATH" }: { title: string; copy: string; href: string; label: string; eyebrow?: string }) {
  return (
    <Link href={href} className="problem-card">
      <span className="eyebrow">{eyebrow}</span>
      <h3>{title}</h3>
      <p>{copy}</p>
      <span className="inline-link">{label} <ArrowUpRight size={14} /></span>
    </Link>
  );
}

// ─── Services Page ────────────────────────────────────────────────────────────

export function ServicesPage() {
  const cards = Object.values(services);
  return (
    <PageFrame>
      <PageHero
        eyebrow="SERVICES"
        title="Crypto payment, treasury and reconciliation services."
        description="I help Web3 businesses fix a specific payment or finance workflow. Custom AI agents, dApps and integrations are also available for defined problems."
      />
      <ProblemLedSection />
      <RelevantProofSection />
      <EngagementsSection />
      <div className="page-content">
        <div className="container">
          <SectionHeading eyebrow="ADDITIONAL CAPABILITIES" title="Other custom engineering services" children="Choose a focused product or AI engineering engagement if your problem needs a different solution." />
          <div className="service-grid">
            {cards.map((service) => (
              <Link className="service-card" key={service.slug} href={`/services/${service.slug}`}>
                <span className="eyebrow">{service.eyebrow}</span>
                <h3>{service.label}</h3>
                <p>{service.description}</p>
                <span className="inline-link">Explore this service <ArrowUpRight size={14} /></span>
              </Link>
            ))}
          </div>
          <div className="split-callout" style={{ marginTop: 80 }}>
            <div>
              <SectionHeading
                eyebrow="HOW TO CHOOSE"
                title="Start with the problem, not the technology."
                children="Every engagement begins by clarifying the outcome and reducing scope to something useful. If you are not sure which service fits, describe the situation and we will help identify the right starting point."
              />
            </div>
            <div className="callout-panel">
              <div className="boundary-list">
                <div className="boundary-item">Every engagement has visible, agreed deliverables.</div>
                <div className="boundary-item">Every service page states what is explicitly outside scope.</div>
                <div className="boundary-item">Every engagement starts with a qualified conversation.</div>
                <div className="boundary-item">Khalid Murtala is directly involved in every project.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageFrame>
  );
}

// ─── Service Detail Data ──────────────────────────────────────────────────────

const serviceDetail = (key: keyof typeof services) => ({
  productDiscovery: {
    good: [
      "You have a real problem but are not sure what to build",
      "You have an idea but need to validate the scope before investing in a build",
      "You want to understand what an MVP should and should not include",
      "You need to decide whether AI or Web3 genuinely belong in the product",
      "A decision-maker is available and willing to engage in the discovery process",
    ],
    deliverables: [
      "Defined problem statement and target user",
      "Review of existing alternatives",
      "Core workflow and user journey",
      "MVP scope: what to build and what to defer",
      "Technical feasibility assessment",
      "Where AI or Web3 adds genuine value vs. unnecessary complexity",
      "Build-ready product direction",
    ],
    exclusions: [
      "Exhaustive market research or formal competitive analysis",
      "Guaranteed product-market fit or validation",
      "Investment readiness documents or pitch decks",
      "Full design system or production-ready UI",
      "Unlimited scope expansion",
    ],
    process: ["Understand the situation", "Map alternatives", "Define the user", "Scope the MVP", "Produce direction"],
  },
  web3MvpDevelopment: {
    good: [
      "You have a validated problem or a clear product concept",
      "You have a prototype, specification, or early product that needs focused execution",
      "You need an AI agent, Solana application, dApp, automation tool, or focused MVP",
      "A decision-maker is available throughout the build",
      "You understand this is about the smallest useful product, not an unlimited build",
    ],
    deliverables: [
      "Working product focused on the agreed core workflow",
      "Frontend interface and backend logic where required",
      "AI agent or Solana integration where applicable",
      "Wallet or API integration where required",
      "Deployment support",
      "Handover documentation and known limitations",
    ],
    exclusions: [
      "Smart-contract audit or formal security certification",
      "Unlimited revisions or scope expansion",
      "Guaranteed user adoption or product-market fit",
      "Token economics, financial modelling, or investment advice",
      "Ongoing maintenance without a separate engagement",
    ],
    process: ["Clarify scope", "Agree first outcome", "Build", "Verify", "Hand over"],
  },
  aiAgentSolanaEngineering: {
    good: [
      "You know the specific capability you need: an AI agent, Solana integration, or automated workflow",
      "You have an existing product that needs a new AI or Solana capability",
      "You need a Telegram or Discord AI agent for a Web3 community",
      "You need on-chain data pipelines, wallet monitoring, or Solana application features",
      "A technical decision-maker is available",
    ],
    deliverables: [
      "AI agent with defined capabilities and documented behaviour",
      "Solana integration or application feature",
      "Automation workflow or data pipeline",
      "Telegram or Discord integration where applicable",
      "Technical documentation and handover",
    ],
    exclusions: [
      "Smart-contract audit or formal penetration testing",
      "Fully autonomous agents that self-modify or self-deploy",
      "Guaranteed on-chain transaction outcomes",
      "Ongoing agent maintenance without a separate engagement",
      "Undefined or open-ended capability scope",
    ],
    process: ["Define capability", "Agree scope and boundaries", "Build", "Test behaviour", "Hand over"],
  },
} as const)[key];

// ─── Service Detail Page ──────────────────────────────────────────────────────

export function ServiceDetailPage({ type }: { type: keyof typeof services }) {
  const service = services[type];
  const details = serviceDetail(type);
  const engagementForService: Record<string, (typeof engagements)[number]> = {
    productDiscovery: engagements[0],
    web3MvpDevelopment: engagements[2],
    aiAgentSolanaEngineering: engagements[1],
  };
  const engagement = engagementForService[type];
  const faqs = SERVICE_FAQS[type];
  return (
    <PageFrame>
      <PageHero eyebrow={service.eyebrow} title={service.title} description={service.description}>
        <ButtonLink href={`/start?type=${service.query}`}>{service.cta}</ButtonLink>
      </PageHero>
      <div className="page-content">
        <div className="container">
          <article className="article">
            <div className="article-body service-depth">{SERVICE_DEPTH[type]}</div>
          </article>
        </div>
        <div className="container detail-grid" style={{ marginTop: 84 }}>
          <div>
            <h2>Is this the right engagement?</h2>
            <p className="legal-copy">
              This service is designed to stay focused, explainable, and useful. It works best when
              the situation is clear enough to agree on a first meaningful outcome.
            </p>
            <h3>Good fit when</h3>
            <ul>{details.good.map((item) => <li key={item}>{item}</li>)}</ul>
            <h3>What you receive</h3>
            <ul>{details.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
            <h3>What is outside scope</h3>
            <ul>{details.exclusions.map((item) => <li key={item}>{item}</li>)}</ul>
            <h3>Process</h3>
            <ol>{details.process.map((item) => <li key={item}>{item}</li>)}</ol>
            <h3>Limitations</h3>
            <p className="legal-copy">
              The exact scope, timeline, integrations, and handover are agreed before work begins.
              No service on this site guarantees adoption, financial outcomes, rankings, security
              certification, or a result outside the written scope. We build focused MVPs and
              product capabilities, not entire companies.
            </p>
          </div>
          <aside className="side-panel">
            <span className="eyebrow">{service.label}</span>
            <h3>{service.title}</h3>
            <p className="capability-copy">
              The first step is a focused conversation about what you are trying to build or solve.
            </p>
            <p className="offer-fit">
              If the engagement is not the right fit, Khalid will say so clearly rather than
              force a project that does not suit the scope.
            </p>
            <ButtonLink href={`/start?type=${service.query}`}>{service.cta}</ButtonLink>
            {engagement && (
              <p className="engagement-aside-price">
                {engagement.priceLabel} · {engagement.duration}. {PRICE_DISCLAIMER}
              </p>
            )}
            <div className="boundary-list" style={{ marginTop: 25 }}>
              <div className="boundary-item">Direct communication with Khalid Murtala.</div>
              <div className="boundary-item">Agreed scope with visible deliverables.</div>
              <div className="boundary-item">Limitations documented at handover.</div>
            </div>
          </aside>
        </div>
        <div className="container service-faq">
          <SectionHeading eyebrow="FAQ" title="Common questions" align="center" />
          <Faq items={faqs} />
        </div>
      </div>
    </PageFrame>
  );
}

// ─── Work Page ────────────────────────────────────────────────────────────────

export function WorkPage() {
  const [filter, setFilter] = useState<"all" | import("@/site").ProjectStatus>("all");
  const shown = useMemo(
    () => filter === "all" ? projects : projects.filter((p) => p.status === filter),
    [filter]
  );
  return (
    <PageFrame>
      <PageHero
        eyebrow="FOUNDER-BUILT WORK"
        title="Real projects. Real evidence. Clearly labelled."
        description="A portfolio of founder-built Web3 projects by Khalid Murtala: AI agents, Solana tools, EVM wallet intelligence, and Web3 automation. These are personal projects, not client case studies."
      />
      <div className="page-content">
        <div className="container">
          <div className="work-filter">
            {(["all", "deployed", "building"] as const).map((value) => (
              <button
                key={value}
                className={`filter-button ${filter === value ? "active" : ""}`}
                onClick={() => setFilter(value)}
              >
                {value}
              </button>
            ))}
          </div>
          <div className="projects-grid">
            {shown.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
          <div className="split-callout" style={{ marginTop: 80 }}>
            <div>
              <SectionHeading
                eyebrow="ABOUT THIS WORK"
                title="Founder-built. Not client work."
                children="Every project shown here was built by Khalid Murtala as a personal experiment or independent product. This is the actual technical work that informs the studio's capabilities."
              />
            </div>
            <div className="callout-panel">
              <div className="boundary-list">
                <div className="boundary-item">All projects are labelled with their current status.</div>
                <div className="boundary-item">No personal project is presented as a client case study.</div>
                <div className="boundary-item">Live demos and repositories are linked where they exist.</div>
                <div className="boundary-item">Limitations are documented honestly on each project page.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageFrame>
  );
}

// ─── Project Detail Page ──────────────────────────────────────────────────────

export function ProjectDetailPage() {
  const [, params] = useRoute("/work/:slug");
  const project = projects.find((item) => item.slug === params?.slug);
  if (!project) return <NotFoundPage />;
  return (
    <PageFrame>
      <div className="reading-progress" data-reading-progress aria-hidden="true" />
      <div className="page-content">
        <div className="container">
          <div className="project-detail-hero">
            <div>
              <span className="personal-label">Founder-built reference implementation. Not client work.</span>
              <h1>{project.name}</h1>
              <p className="hero-copy">{project.description}</p>
              <dl className="project-facts">
                <div>
                  <dt>Category</dt>
                  <dd>{project.category}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{project.status}</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>Founder · Product Engineer · AI Integration Lead</dd>
                </div>
                <div>
                  <dt>Built with</dt>
                  <dd>{project.stack.join(", ")}</dd>
                </div>
              </dl>
              <div className="card-meta" style={{ marginTop: 25 }}>
                <span className="status-badge">{project.status}</span>
                <span className="tag">{project.category}</span>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-link">
                    Live demo <ExternalLink size={13} />
                  </a>
                )}
                {project.repoUrl && (
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-link">
                    GitHub repository <Github size={13} />
                  </a>
                )}
              </div>
            </div>
            <div className="project-hero-visual">
              <ProjectArt slug={project.slug} />
              <span>{project.name}</span>
            </div>
          </div>
          <div className="detail-grid" style={{ marginTop: 70 }}>
            <div>
              <h2>What it does</h2>
              <p>{project.whatItDoes}</p>
              <h3>The problem it addresses</h3>
              <p>{project.problem}</p>
              <h3>Key decisions</h3>
              <ul>{project.decisions.map((item) => <li key={item}>{item}</li>)}</ul>
              <h3>Built with</h3>
              <p>{project.stack.join(", ")}.</p>
              <div className="stack-chips">
                {project.stack.map((tech) => (
                  <span className="tag" key={tech}>{tech}</span>
                ))}
              </div>
              <h3>Known limitations</h3>
              <ul>{project.limitations.map((item) => <li key={item}>{item}</li>)}</ul>
              <h3>What this demonstrates</h3>
              <ul>{project.lessons.map((item) => <li key={item}>{item}</li>)}</ul>
              <h3>Demo video</h3>
              <div className="demo-placeholder" role="note" aria-label="Demo video placeholder">
                <p>No demo video yet. Explore the live demo or repository to see this project in action.</p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-link">
                      Open live demo <ExternalLink size={13} />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-link">
                      Open repository <Github size={13} />
                    </a>
                  )}
                </div>
              </div>
            </div>
            <aside className="side-panel">
              <span className="eyebrow">RELATED SERVICE</span>
              <h3>Discuss something similar</h3>
              <p className="capability-copy">
                Tell us what you are trying to build and we can help shape the first useful version.
              </p>
              <ButtonLink href={`/start?project=${project.slug}`}>
                Discuss a similar project
              </ButtonLink>
              <Link href={project.relatedService} className="inline-link" style={{ marginTop: 16, display: "inline-flex" }}>
                Explore related service <ChevronRight size={14} />
              </Link>
            </aside>
          </div>
        </div>
        {projectNarrative(project.slug) && (
          <div className="container">
            <article className="article">
              <div className="article-body service-depth">{projectNarrative(project.slug)}</div>
            </article>
          </div>
        )}
      </div>
    </PageFrame>
  );
}

// ─── About Page ───────────────────────────────────────────────────────────────

export function AboutPage() {
  return (
    <PageFrame>
      <PageHero
        eyebrow="ABOUT THE FOUNDER & STUDIO"
        title="About Khalid Murtala | The Web3 Wizard Labs"
        description="Khalid Murtala is the founder and AI/Web3 engineer behind The Web3 Wizard Labs. He focuses on crypto payment workflows, reconciliation, non-custodial treasury operations and transaction data, with custom AI agents, dApps and integrations as additional engineering capabilities."
      />
      <div className="page-content">
        <div className="container about-grid">
          <aside className="about-aside">
            <img
              src="/images/khalid-murtala.webp"
              alt="Portrait of Khalid Murtala, founder of The Web3 Wizard Labs"
              className="founder-portrait"
              loading="lazy"
            />
            <span className="eyebrow">FOUNDER PROFILE</span>
            <h3>Khalid Murtala · The Web3 Wizard</h3>
            <p className="about-copy">
              Founder &amp; AI/Web3 Product Engineer behind The Web3 Wizard Labs. Based in Kano, Nigeria (UTC+1).
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, margin: "20px 0" }}>
              <a href="https://github.com/theweb3wizard" target="_blank" rel="noreferrer" className="inline-link" data-track="about-github">
                GitHub: theweb3wizard <ExternalLink size={13} />
              </a>
              <a href="https://x.com/theweb3wizard00" target="_blank" rel="noreferrer" className="inline-link" data-track="about-x">
                X (Twitter): @theweb3wizard00 <ExternalLink size={13} />
              </a>
              <a href="https://www.linkedin.com/in/theweb3wizard00" target="_blank" rel="noreferrer" className="inline-link" data-track="about-linkedin">
                LinkedIn: Khalid Murtala <ExternalLink size={13} />
              </a>
              <a href="https://t.me/theweb3wizard00" target="_blank" rel="noreferrer" className="inline-link" data-track="about-telegram">
                Telegram: @theweb3wizard00 <ExternalLink size={13} />
              </a>
              <a href="https://medium.com/@theweb3wizard00" target="_blank" rel="noreferrer" className="inline-link" data-track="about-medium">
                Medium: @theweb3wizard00 <ExternalLink size={13} />
              </a>
              <a href="https://substack.com/@theweb3wizard00" target="_blank" rel="noreferrer" className="inline-link" data-track="about-substack">
                Substack: @theweb3wizard00 <ExternalLink size={13} />
              </a>
              <a href="https://spellbook.theweb3wizard.xyz" target="_blank" rel="noreferrer" className="inline-link" data-track="about-spellbook" style={{ color: "var(--gold)" }}>
                Spellbook Marketplace ↗
              </a>
            </div>
            <ButtonLink href="/start">Start a conversation</ButtonLink>
            <div style={{ display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
              <ButtonLink href="/khalid-murtala" variant="secondary">Authoritative entity page</ButtonLink>
            </div>
          </aside>
          <div>
            <h2>Founder biography &amp; technical focus</h2>
            <p className="about-copy">
              Khalid Murtala is the founder and AI/Web3 engineer behind The Web3 Wizard Labs. He focuses on crypto payment workflows, reconciliation, non-custodial treasury operations and transaction data, with custom AI agents, dApps and integrations as additional engineering capabilities.
            </p>
            <p className="about-copy">
              His engineering work focuses on turning complex on-chain mechanisms and AI capabilities into coherent, bounded, human-usable products. This includes autonomous Telegram and Discord operational agents, Solana event monitors and token-flow filters, EVM wallet intelligence heuristics, and Safe multisig batching pipelines.
            </p>

            <h3>The studio &amp; Spellbook relationship</h3>
            <p className="about-copy">
              <strong>The Web3 Wizard Labs</strong> is the custom product engineering studio handling bespoke AI agent development, Solana and EVM integrations, and focused Web3 MVPs. <strong>Spellbook</strong> is its productized marketplace for defined Web3 AI-agent deployments, with scoped delivery, zero private-key custody, documented workflows, and source-code handover for eligible one-off deployments.
            </p>

            <h3>Working method</h3>
            <div className="process-grid" style={{ gridTemplateColumns: "1fr", margin: "24px 0" }}>
              <div className="process-step">
                <span className="process-number">01</span>
                <h3>Understand</h3>
                <p>Get clear on the real problem, the target user, and operational constraints before writing code.</p>
              </div>
              <div className="process-step">
                <span className="process-number">02</span>
                <h3>Define</h3>
                <p>Scope the smallest useful product. Agree on unambiguous acceptance criteria and security boundaries.</p>
              </div>
              <div className="process-step">
                <span className="process-number">03</span>
                <h3>Build</h3>
                <p>AI-native execution. Fast technical delivery with strict enforcement of least privilege and idempotency.</p>
              </div>
              <div className="process-step">
                <span className="process-number">04</span>
                <h3>Verify</h3>
                <p>Test failure paths, RPC rate limits, and edge cases. Document known limitations and operating boundaries.</p>
              </div>
              <div className="process-step">
                <span className="process-number">05</span>
                <h3>Ship</h3>
                <p>Deploy to production with staging signoff, full handover documentation, and source code ownership.</p>
              </div>
            </div>

            <h3>Human accountability for AI-assisted development</h3>
            <p className="about-copy">
              AI accelerates research, architectural scaffolding, test generation, and boilerplate coding. However, AI output is never treated as automatically correct. Khalid directly architects every workflow, understands key system trade-offs, tests edge cases, and remains personally accountable for what gets delivered.
            </p>

            <h3>Founder-built today. Opening selected deployments.</h3>
            <p className="about-copy">
              The public portfolio consists of products and experiments built directly by Khalid Murtala. They are clearly labelled and are not presented as client work.
            </p>
            <p className="about-copy">
              The Web3 Wizard Labs is now accepting a limited number of tightly scoped deployments for Web3 teams with a specific AI, automation, or on-chain operations problem. Each engagement is scoped clearly, measured against defined acceptance criteria, and documented transparently.
            </p>
            <div style={{ margin: "20px 0" }}>
              <ButtonLink href="/start?type=integration-sprint">Apply for a founding deployment</ButtonLink>
            </div>

            <h3>Explicit limitations</h3>
            <p className="about-copy">
              We do not present personal projects as client work. We do not provide formal smart-contract audits, mathematical penetration tests, or security certifications. We do not offer financial advice, token marketing, or guaranteed user adoption. We build focused, reliable products and capabilities with defined boundaries.
            </p>
          </div>
        </div>
      </div>
      <section className="cta-section">
        <div className="container">
          <span className="eyebrow">NEXT STEP</span>
          <h2>Have a Web3 problem worth turning into a product?</h2>
          <ButtonLink href="/start">Start a conversation</ButtonLink>
        </div>
      </section>
    </PageFrame>
  );
}

// ─── Khalid Murtala Authoritative Entity Page (/khalid-murtala) ───────────────

export function KhalidMurtalaPage() {
  return (
    <PageFrame>
      <PageHero
        eyebrow="FOUNDER & AI/WEB3 PRODUCT ENGINEER"
        title="Khalid Murtala · The Web3 Wizard"
        description="Khalid Murtala is the founder and AI/Web3 engineer behind The Web3 Wizard Labs. He focuses on crypto payment workflows, reconciliation, non-custodial treasury operations and transaction data, with custom AI agents, dApps and integrations as additional engineering capabilities."
      >
        <div className="hero-actions">
          <ButtonLink href="/start">Start a conversation</ButtonLink>
          <BookFitCallButton />
        </div>
        <div className="hero-actions hero-tertiary no-print">
          <button type="button" className="button button-text" onClick={() => window.print()}>
            <Printer size={15} /> Print or save entity brief as PDF
          </button>
        </div>
      </PageHero>

      <div className="page-content">
        <div className="container detail-grid">
          <div>
            <h2>Entity overview &amp; public role</h2>
            <p>
              Khalid Murtala is the founder and AI/Web3 Product Engineer behind The Web3 Wizard Labs. Known publicly by the brand alias <strong>The Web3 Wizard</strong>, he builds practical AI agents, Solana applications, EVM wallet intelligence tools, Web3 automation, and focused MVPs for Web3 founders and teams.
            </p>
            <p>
              Currently accepting project inquiries · Based in Kano, Nigeria (UTC+1).
            </p>

            <h3>Core technical focus</h3>
            <ul>
              <li><strong>Secure AI Agent Architectures:</strong> Autonomous Telegram and Discord bots, policy-controlled execution layers, and least-privilege tool design.</li>
              <li><strong>Solana Integrations:</strong> Real-time webhook monitors, Anchor IDL parsing, priority fee tuning, and whale tracking on Pump.fun and Raydium.</li>
              <li><strong>EVM Wallet Intelligence:</strong> Cross-chain wallet scanning across Ethereum, Base, Polygon, BNB Chain, and Arbitrum with behavioral risk scoring.</li>
              <li><strong>Web3 Operations Automation:</strong> Contributor payout batching via Safe multisig APIs, avoiding spreadsheet human errors and duplicate transactions.</li>
              <li><strong>Focused MVPs &amp; dApps:</strong> Turning vague founder ideas into scoped, working software within 3 to 8 weeks.</li>
            </ul>

            <h3>Relationship with Spellbook</h3>
            <p>
              Khalid operates <strong>The Web3 Wizard Labs</strong> for custom, high-touch AI and Web3 product engineering. He also built and maintains <strong>Spellbook</strong> (spellbook.theweb3wizard.xyz), a productized marketplace offering defined Web3 AI-agent deployments with crypto checkout, live milestone tracking, and source-code handover.
            </p>

            <h3>Working method</h3>
            <p>
              Every build follows a strict five-step discipline: <strong>Understand → Define → Build → Verify → Ship</strong>. Engagements begin with a fit conversation and explicit scoping. Khalid directly architectures, writes, tests, and documents every deployment.
            </p>

            <h3>Human accountability in AI-native engineering</h3>
            <p>
              AI accelerates velocity, but artificial intelligence is never given unsupervised authority over key decisions, code quality, or on-chain execution. Khalid inspects every integration boundary, tests failure paths, and remains directly accountable for what is delivered.
            </p>

            <h3>Founder-built reference implementations</h3>
            <p>
              The public portfolio consists of products and experiments built directly by Khalid Murtala. They are clearly labelled as founder-built reference implementations and are not presented as client work:
            </p>
            <ul>
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link href={`/work/${project.slug}`} className="inline-link" style={{ marginTop: 0 }}>
                    {project.name}
                  </Link>
                  {": "}{project.summary}
                  {project.liveUrl && (
                    <>
                      {" "}<a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-link" style={{ marginTop: 0 }}>Live</a>
                    </>
                  )}
                  {project.repoUrl && (
                    <>
                      {" "}<a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-link" style={{ marginTop: 0 }}>GitHub</a>
                    </>
                  )}
                </li>
              ))}
            </ul>

            <h3>Writing and insights</h3>
            <p>
              Khalid publishes technical essays on Web3 MVP scoping, AI agent security boundaries, prototype failure modes, and developer evaluation:
            </p>
            <ul>
              {insights.slice(0, 6).map((item) => (
                <li key={item.slug}>
                  <Link href={`/insights/${item.slug}`} className="inline-link" style={{ marginTop: 0 }}>
                    {item.title}
                  </Link>
                  {": "}{item.description}
                </li>
              ))}
            </ul>

            <h3>Clear limitations</h3>
            <p>
              The Web3 Wizard Labs does not provide formal smart-contract audits, formal penetration testing, product-market fit guarantees, or token investment advice. All systems operate under zero private-key custody.
            </p>
          </div>

          <aside className="side-panel">
            <img
              src="/images/khalid-murtala.webp"
              alt="Portrait of Khalid Murtala, founder of The Web3 Wizard Labs"
              className="founder-portrait square"
              loading="lazy"
            />
            <span className="eyebrow">VERIFIED ENTITY LINKS</span>
            <h3>Khalid Murtala</h3>
            <p className="capability-copy">
              Founder &amp; AI/Web3 Product Engineer · The Web3 Wizard Labs
            </p>
            <div className="social-links" style={{ margin: "20px 0" }}>
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="inline-link" style={{ display: "flex", justifyContent: "space-between", margin: "6px 0" }}>
                  <span>{link.label}</span>
                  <ExternalLink size={12} />
                </a>
              ))}
              <a href="https://spellbook.theweb3wizard.xyz" target="_blank" rel="noreferrer" className="inline-link" style={{ display: "flex", justifyContent: "space-between", margin: "6px 0", color: "var(--gold)" }}>
                <span>Spellbook Marketplace</span>
                <ExternalLink size={12} />
              </a>
            </div>
            <ButtonLink href="/start">Start a conversation</ButtonLink>
            <div style={{ marginTop: 12 }}>
              <BookFitCallButton />
            </div>
          </aside>
        </div>
      </div>
    </PageFrame>
  );
}

// ─── Insights Page ────────────────────────────────────────────────────────────

export function InsightsPage() {
  return (
    <PageFrame>
      <PageHero
        eyebrow="INSIGHTS"
        title="Practical thinking for Web3 founders building real products."
        description="Articles on Web3 product decisions, AI-native development, Solana applications, MVP scoping, and building dApps that real users can navigate."
      />
      <div className="page-content">
        <div className="container">
          <div className="insight-grid">
            {insights.map((item) => (
              <Link href={`/insights/${item.slug}`} className="insight-card" key={item.slug}>
                <span className="eyebrow">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20 }}>
                  <span className="inline-link">{item.readingTime} <ArrowUpRight size={14} /></span>
                  <span style={{ fontSize: 11, color: "var( - muted)", fontFamily: "'DM Mono', monospace" }}>
                    {item.datePublished}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </PageFrame>
  );
}

// ─── Insight Detail Page ──────────────────────────────────────────────────────

export function InsightDetailPage() {
  const [, params] = useRoute("/insights/:slug");
  const item = insights.find((insight) => insight.slug === params?.slug);
  if (!item) return <NotFoundPage />;
  const Body = INSIGHT_BODIES[item.slug];
  const idx = insights.findIndex((insight) => insight.slug === item.slug);
  const prev = idx > 0 ? insights[idx - 1] : null;
  const next = idx >= 0 && idx < insights.length - 1 ? insights[idx + 1] : null;
  return (
    <PageFrame>
      <div className="reading-progress" data-reading-progress aria-hidden="true" />
      <div className="page-content">
        <article className="article">
          <span className="eyebrow">{item.category} • {item.readingTime}</span>
          <h1>{item.title}</h1>
          <div className="article-meta">
            By Khalid Murtala · The Web3 Wizard | The Web3 Wizard Labs &nbsp;·&nbsp; {item.datePublished}
          </div>
          <div className="article-body">
            {Body ? <Body /> : <p>{item.description}</p>}
          </div>
          <div style={{ marginTop: 48, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <ButtonLink href={item.relatedService}>Explore the related service</ButtonLink>
            <ButtonLink href="/work" variant="secondary">View founder-built projects</ButtonLink>
          </div>
          {(prev || next) && (
            <nav className="article-nav" aria-label="More insights">
              {prev ? (
                <Link href={`/insights/${prev.slug}`} rel="prev" className="article-nav-link">
                  <span className="article-nav-label">Previous</span>
                  <span className="article-nav-title">{prev.title}</span>
                </Link>
              ) : <span />}
              {next ? (
                <Link href={`/insights/${next.slug}`} rel="next" className="article-nav-link article-nav-next">
                  <span className="article-nav-label">Next</span>
                  <span className="article-nav-title">{next.title}</span>
                </Link>
              ) : <span />}
            </nav>
          )}
        </article>
      </div>
    </PageFrame>
  );
}

// ─── Start / Contact Page ─────────────────────────────────────────────────────

export function StartPage() {
  const { initialType, projectParam, isFitCall } = getInquiryContext(useSearch());
  const projectContext = projects.find((item) => item.slug === projectParam);
  const booking = getBookingHref();
  const mutation = trpc.inquiries.create.useMutation();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", company: "", projectUrl: "",
    description: "",
    situation: isFitCall ? "fit-call" : initialType, stage: "idea", timeline: "", budget: "",
    success: "", consent: false, website: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formState = getInquiryFormState(mutation.isPending, sent);
  const submitA11y = getInquirySubmitA11y(formState);
  const update = (key: string, value: string | boolean) =>
    setForm((current) => ({ ...current, [key]: value }));
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (shouldBlockInquirySubmit(formState)) return;
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please add your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Please add a valid email address.";
    if (form.description.trim().length < 30) next.description = "Please share at least 30 characters about the problem you are solving.";
    if (form.description.trim().length > 2000) next.description = "Please keep the problem description under 2,000 characters.";
    if (form.success.trim().length > 2000) next.form = "Please keep the optional success criteria under 2,000 characters.";
    if (!inquiryMessageFits(form)) {
      next.form = `This inquiry is too long to deliver. Please shorten the message or optional details, or email ${CONTACT_EMAIL}. Your text has not been sent.`;
    }
    if (!form.consent) next.consent = "Consent is required so we can reply.";
    setErrors(next);
    if (Object.keys(next).length) return;
    try {
      await mutation.mutateAsync(form);
      setSent(true);
    } catch {
      setErrors({ form: `Something went wrong while sending. Please try again or email ${CONTACT_EMAIL}.` });
    }
  };
  return (
    <PageFrame>
      <PageHero
        eyebrow="START A CONVERSATION"
        title={isFitCall ? "Arrange a short fit call." : "Tell me what needs fixing."}
        description="A short description is enough to start. I will review your request and suggest the next step if the problem fits."
      >
        {isFitCall && !booking.external && (
          <p className="fit-call-note">
            Send the form below and Khalid will reply personally within two business days to arrange a fit call. Prefer direct email?{" "}
            <a className="inline-link" href={`mailto:${CONTACT_EMAIL}`} data-track="fit-call-email">{CONTACT_EMAIL}</a>
          </p>
        )}
        {isFitCall && booking.external && (
          <p className="fit-call-note">
            <a href={booking.href} target="_blank" rel="noreferrer" className="inline-link" data-track="external-scheduler">
              Prefer to pick a time directly? Open the scheduler <ArrowUpRight size={14} />
            </a>
          </p>
        )}
        {projectContext && (
          <p className="fit-call-note">
            You are asking about something similar to <strong>{projectContext.name}</strong>:
            a founder-built reference implementation, not client work. Mention what your team needs built differently in the brief below.
          </p>
        )}
      </PageHero>
      <div className="page-content">
        <div className="container form-shell">
          <div>
            <SectionHeading
              eyebrow="WHAT HAPPENS NEXT"
              title="A clear first message is enough."
              children="Khalid Murtala reviews every inquiry personally and replies if the project looks like a good fit. No pitch deck required. If it is not the right fit, you will be told directly."
            />
            <div className="boundary-list">
              <div className="boundary-item">Describe the problem or operational bottleneck in plain English.</div>
              <div className="boundary-item">Choose an engagement if you already know what you need, or leave it as not sure.</div>
              <div className="boundary-item">Receive a direct, candid response within two business days.</div>
            </div>
            <div className="fit-check-panel">
              <strong>Prefer to ask one question first?</strong>
              <p>Email directly if you want to check technical feasibility or availability before completing the form.</p>
              <a className="inline-link" href={`mailto:${CONTACT_EMAIL}`} data-track="direct-email-inquiry">
                {CONTACT_EMAIL} <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="fit-check-panel">
              <strong>When it's not a fit</strong>
              <p>To respect your time, please don't enquire if your project requires:</p>
              <div className="boundary-list" style={{ marginTop: 12 }}>
                <div className="boundary-item">Formal smart-contract audits or mathematical penetration testing.</div>
                <div className="boundary-item">Guaranteed users, token liquidity, or product-market fit.</div>
                <div className="boundary-item">Unbounded, open-ended development without defined milestones.</div>
                <div className="boundary-item">Token economics speculation or financial investment advice.</div>
              </div>
            </div>
          </div>
          <div className="form-card">
            <div className="form-progress" aria-hidden="true"><span data-form-progress /></div>
            {formState === "success" ? (
              <div className="form-success" role="status" aria-live="polite">
                <div className="success-icon" aria-hidden="true"><Check size={22} strokeWidth={2.5} /></div>
                <div className="success-copy">
                  <strong>Inquiry received.</strong>
                  <p>Khalid reviews every inquiry personally. If the project looks like a fit, you will receive a reply within two business days with the recommended next step. If it is not a fit, you will be told directly.</p>
                  <span>Thank you for reaching out.</span>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="form-grid">
                  <Field label="Full name" name="name" value={form.name} onChange={update} error={errors.name} required />
                  <Field label="Email address" name="email" type="email" value={form.email} onChange={update} error={errors.email} required />
                  <Field label="What problem are you trying to solve?" name="description" as="textarea" value={form.description} onChange={update} error={errors.description} required className="full" hint="Tell me what is broken or taking too much time (at least 30 characters). Do not include private keys, seed phrases or sensitive customer data." />
                  <Field label="Preferred route" name="situation" as="select" value={form.situation} onChange={update} className="full">
                    <option value="not-sure">Not sure yet, help me figure it out</option>
                    {engagements.map((engagement) => (
                      <option key={engagement.id} value={engagement.inquiryType}>
                        {engagement.name} ({engagement.priceLabel.toLowerCase()})
                      </option>
                    ))}
                    <option value="spellbook">Spellbook or custom agent request</option>
                    <option value="fit-call">Book a fit call discussion</option>
                  </Field>
                  <details className="field full">
                    <summary>Optional project details</summary>
                    <div className="form-grid" style={{ marginTop: 12 }}>
                  <Field label="Company or project name" name="company" value={form.company} onChange={update} />
                  <Field label="Project or protocol website / repo URL" name="projectUrl" value={form.projectUrl} onChange={update} hint="Optional: public project link" />
                  <Field label="Desired timeline" name="timeline" as="select" value={form.timeline} onChange={update}>
                    <option value="">Not sure</option>
                    <option value="asap">As soon as possible</option>
                    <option value="1-month">Within 1 month</option>
                    <option value="1-3-months">1 to 3 months</option>
                    <option value="3-plus-months">3+ months</option>
                  </Field>
                  <Field label="Rough budget range" name="budget" as="select" value={form.budget} onChange={update}>
                    <option value="">Prefer not to say yet</option>
                    <option value="under-2k">Under $2,000</option>
                    <option value="2k-10k">$2,000 - $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-plus">$25,000+</option>
                  </Field>
                  <Field label="What does a successful first version look like?" name="success" as="textarea" value={form.success} onChange={update} className="full" hint="Optional: key acceptance criteria, delivered milestones, or what would make this a win." />
                    </div>
                  </details>
                  <div className="field full">
                    <label>
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => update("consent", e.target.checked)}
                        style={{ marginRight: 8 }}
                      />
                      I consent to The Web3 Wizard Labs receiving this inquiry and using the provided
                      details to respond. I understand this data is not stored in a database and is
                      delivered via Telegram notification to Khalid Murtala.
                    </label>
                    {errors.consent && <span className="form-error">{errors.consent}</span>}
                  </div>
                  <input type="text" name="website" value={form.website} onChange={(e) => update("website", e.target.value)} style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  {errors.form && <p className="form-error full">{errors.form}</p>}
                  <div className="full">
                    <button
                      type="submit"
                      className="button button-primary"
                      disabled={submitA11y.disabled}
                      aria-busy={submitA11y.busy}
                      aria-live="polite"
                      data-track="inquiry-submit"
                    >
                      {formState === "submitting" ? (
                        <><Loader2 size={15} className="submit-spinner" /> Sending…</>
                      ) : "Start the conversation"}
                    </button>
                    <p className="form-note" style={{ marginTop: 12 }}>
                      Typically reviewed within two business days. No automated replies.
                    </p>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </PageFrame>
  );
}

// ─── Field component ──────────────────────────────────────────────────────────

function Field({
  label, name, value, onChange, error, required, type = "text",
  as, children, className, hint,
}: {
  label: string; name: string; value: string; onChange: (k: string, v: string | boolean) => void;
  error?: string; required?: boolean; type?: string; as?: "textarea" | "select";
  children?: React.ReactNode; className?: string; hint?: string;
}) {
  const id = `field-${name}`;
  return (
    <div className={`field${className ? ` ${className}` : ""}`}>
      <label htmlFor={id}>{label}{required && " *"}</label>
      {as === "textarea" ? (
        <textarea id={id} name={name} value={value} onChange={(e) => onChange(name, e.target.value)} required={required} />
      ) : as === "select" ? (
        <select id={id} name={name} value={value} onChange={(e) => onChange(name, e.target.value)}>
          {children}
        </select>
      ) : (
        <input id={id} name={name} type={type} value={value} onChange={(e) => onChange(name, e.target.value)} required={required} />
      )}
      {hint && <small>{hint}</small>}
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}

// ─── Profile / Hire Khalid Page ───────────────────────────────────────────────

export function ProfilePage() {
  const selectedWork = projects.filter((p) => p.featured);
  return (
    <PageFrame>
      <div className="profile-printable">
        <PageHero
          eyebrow="PROFILE: KHALID MURTALA"
          title="Khalid Murtala, Web3 Payment &amp; Treasury Engineer"
          description="I help Web3 businesses reconcile stablecoin payments, repair payment integrations, monitor treasury activity and prepare clean transaction records for finance teams. AI agents, dApps and custom integrations are capabilities I use when the workflow needs them."
        >
          <div className="hero-actions">
            <ButtonLink href="/start">Start a Conversation</ButtonLink>
            <BookFitCallButton />
          </div>
          <div className="hero-actions hero-tertiary no-print">
            <button type="button" className="button button-text" onClick={() => window.print()}>
              <Printer size={15} /> Print or save this profile as PDF
            </button>
          </div>
        </PageHero>
        <div className="page-content">
          <div className="container detail-grid">
            <div>
              <h2>Professional summary</h2>
              <p>
                Founder of The Web3 Wizard Labs. I focus on practical payment and financial operations engineering for Web3 teams. I also build AI agents, dApps, automation tools and focused products when they solve a defined business problem. AI accelerates the work; I remain accountable for what ships.
              </p>
              <h3>What I build</h3>
              <ul>
                <li>AI agents for Telegram, Discord, and Web3 workflows</li>
                <li>AI × Web3 product features and agentic pipelines</li>
                <li>Decentralised applications on Solana and EVM chains</li>
                <li>Wallet intelligence and on-chain data tools</li>
                <li>Web3 automation and community operations tools</li>
                <li>Focused product MVPs for early-stage founders</li>
              </ul>
              <h3>Primary technical skills</h3>
              <div className="stack-chips">
                {primarySkills.map((skill) => (
                  <span className="tag" key={skill}>{skill}</span>
                ))}
              </div>
              <h3>Selected projects</h3>
              <p>
                All projects below are founder-built reference implementations, not client work.
                Each links to a live demo and public repository where available.
              </p>
              <ul>
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link href={`/work/${project.slug}`} className="inline-link" style={{ marginTop: 0 }}>
                      {project.name}
                    </Link>
                    {": "}{project.summary}
                    {project.liveUrl && (
                      <>
                        {" "}<a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-link" style={{ marginTop: 0 }}>Live</a>
                      </>
                    )}
                    {project.repoUrl && (
                      <>
                        {" "}<a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-link" style={{ marginTop: 0 }}>GitHub</a>
                      </>
                    )}
                  </li>
                ))}
              </ul>
              <h3>Current focus</h3>
              <p>
                Practical AI-native Web3 products: AI agents, wallet intelligence, Web3 operations
                tools, developer support tools, controlled on-chain workflows, and Solana and EVM
                integrations.
              </p>
              <h3>Availability</h3>
              <ul>
                <li>Fixed-scope sprints &amp; custom builds: accepting new client engagements, starting with a short fit conversation.</li>
                <li>Direct founder execution: you work straight with Khalid from scoping through 30-day post-launch coverage.</li>
                <li>Reviews every inquiry personally, typically within two business days.</li>
              </ul>
            </div>
            <aside className="side-panel">
              <img
                src="/images/khalid-murtala.webp"
                alt="Portrait of Khalid Murtala, founder of The Web3 Wizard"
                className="founder-portrait square"
                loading="lazy"
              />
              <span className="eyebrow">CONTACT & LINKS</span>
              <h3>Work with Khalid</h3>
              <div className="profile-links">
                {socialLinks.map((link) => (
                  <a key={link.label} href={link.href} target={link.href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer" className="inline-link">
                    {link.label}: {link.handle} <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
              <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
                <ButtonLink href="/work">View the work</ButtonLink>
                <ButtonLink href="/services" variant="secondary">View services</ButtonLink>
                <ButtonLink href="/start" variant="secondary">Start a conversation</ButtonLink>
              </div>
              <p className="engagement-aside-price" style={{ marginTop: 20 }}>
                Engagements start from $750 (discovery). {PRICE_DISCLAIMER}
              </p>
            </aside>
          </div>
          <div className="container" style={{ marginTop: 60 }}>
            <SectionHeading
              eyebrow="SELECTED WORK"
              title="Evidence, not claims."
              children="The same founder-built projects shown across this site."
            />
            <div className="projects-grid">
              {selectedWork.map((project: Project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <FinalCtaSection />
    </PageFrame>
  );
}

// ─── AI Agents Landing Page ───────────────────────────────────────────────────

const agentUseCases = [
  {
    title: "Documentation and support agents",
    problem: "Web3 products bury answers in docs, Discord threads, and scattered announcements.",
    who: "Founders and small teams drowning in repeat support questions.",
    does: "Answers from defined sources, escalates what it cannot verify, and logs every conversation.",
    doesNot: "It does not invent policy, promise outcomes, or replace human support for sensitive cases.",
    clientAngle: "As a client project: a support agent scoped to your docs, with escalation rules you approve.",
  },
  {
    title: "Wallet intelligence agents",
    problem: "On-chain wallet data is public but unreadable to non-technical stakeholders.",
    who: "Founders, analysts, and teams doing diligence on counterparties or users.",
    does: "Turns wallet history into plain-English behaviour summaries, portfolio breakdowns, and risk signals.",
    doesNot: "It does not give financial advice or certify that a wallet is safe.",
    clientAngle: "As a client project: a wallet-intelligence workflow scoped to your chains and questions. Reference: WalletLens.",
  },
  {
    title: "Transaction investigation assistants",
    problem: "A confusing transaction can take hours to unpack across explorers and logs.",
    who: "Operators and developers triaging failed or unexpected on-chain behaviour.",
    does: "Walks through transaction history step by step and explains what happened in readable language.",
    doesNot: "It does not reverse transactions or guarantee it catches every edge case.",
    clientAngle: "As a client project: an investigation assistant scoped to your protocol or chain.",
  },
  {
    title: "Web3 community operations agents",
    problem: "Community channels need constant moderation and repetitive question-answering.",
    who: "Community-led projects on Telegram and Discord.",
    does: "Reasons over conversation context, answers within defined boundaries, and can trigger defined on-chain actions such as tipping contributors.",
    doesNot: "It does not self-modify, invent permissions, or act outside its approved capability set.",
    clientAngle: "As a client project: a community agent with capabilities and refusal rules you define. Valor is a separate reward closeout reference.",
  },
  {
    title: "Treasury monitoring agents",
    problem: "Treasury movements go unnoticed until someone asks uncomfortable questions.",
    who: "DAOs, protocols, and small teams managing shared funds.",
    does: "Watches defined wallets and delivers plain-English alerts when meaningful movements occur.",
    doesNot: "It does not move funds, approve spending, or replace multisig controls.",
    clientAngle: "As a client project: a monitoring workflow scoped to your wallets, thresholds, and alert channels.",
  },
  {
    title: "Developer support agents",
    problem: "Developers integrating your product hit the same integration questions repeatedly.",
    who: "Infrastructure and protocol teams with external builders.",
    does: "Answers integration questions from your docs and examples, with code pointers and escalation paths.",
    doesNot: "It does not debug private codebases or guarantee integration outcomes.",
    clientAngle: "As a client project: a developer assistant grounded in your documentation.",
  },
  {
    title: "Research and intelligence workflows",
    problem: "Grant programs, ecosystems, and analysts need structured reads on noisy activity.",
    who: "Ecosystem teams and researchers tracking builders, grants, or governance.",
    does: "Collects defined signals, summarises them on a schedule, and cites its sources.",
    doesNot: "It does not make funding decisions or verify off-chain claims.",
    clientAngle: "As a client project: a research pipeline scoped to your sources and output format.",
  },
  {
    title: "Controlled on-chain workflows",
    problem: "Some operations should happen automatically, but only within strict limits.",
    who: "Teams that need automation without giving an agent the keys to everything.",
    does: "Executes pre-approved actions within policy limits, with audit trails and human approval gates for anything sensitive.",
    doesNot: "It does not self-deploy, expand its own permissions, or act without a trace.",
    clientAngle: "As a client project: an automation scoped to approved actions, with you holding the approval keys. Reference: AgentHub.",
  },
];

export function AiAgentsPage() {
  return (
    <PageFrame>
      <PageHero
        eyebrow="AI AGENTS"
        title="Practical AI agents for real Web3 workflows."
        description="An AI agent in Web3 is a system that takes a defined input, reasons about it with a language model, and performs a bounded action against wallets, contracts, or on-chain data. Every example below is a founder-built reference implementation with defined capabilities, explicit boundaries, audit trails, and human approval where it matters. None of these are client deployments."
      >
        <div className="hero-actions">
          <a
            href="https://spellbook.theweb3wizard.xyz/agents"
            target="_blank"
            rel="noopener noreferrer"
            className="button button-primary"
          >
            Browse Spellbook Marketplace <ArrowUpRight size={15} />
          </a>
          <ButtonLink href="/start?type=integration-sprint" variant="secondary">
            Discuss an Integration
          </ButtonLink>
          <a
            href="https://spellbook.theweb3wizard.xyz/requests/new"
            target="_blank"
            rel="noopener noreferrer"
            className="button button-secondary"
          >
            Custom Agent Commission <ArrowUpRight size={15} />
          </a>
        </div>
      </PageHero>
      <div className="page-content">
        <div className="container">
          <SectionHeading
            eyebrow="EVIDENCE FIRST"
            title="Built, shipped, and labelled honestly."
            children="These reference implementations show what the agent work actually looks like."
          />
          <div className="projects-grid">
            {projects
              .filter((p) => ["spellbook", "valor", "agenthub", "walletlens"].includes(p.slug))
              .map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
          </div>

          <div className="split-callout" style={{ marginTop: 60, marginBottom: 20 }}>
            <div>
              <SectionHeading
                eyebrow="AI AGENT MARKETPLACE"
                title="Spellbook: Turnkey Web3 AI agents ready to deploy."
                children="Need pre-configured autonomous agents without the agency wait? Spellbook is our dedicated marketplace of specialised agents across Telegram, Discord, DeFi monitoring, and wallet intelligence with USDT or USDC checkout, source code handover, and managed hosting options."
              />
            </div>
            <div className="callout-panel">
              <p className="capability-copy">
                Choose between full source code ownership (one-off package) or hands-off hosting (managed subscription). Every order includes an interactive customer workspace, encrypted setup credential intake, and real-time Telegram operator dispatch.
              </p>
              <div style={{ marginTop: 25, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a
                  href="https://spellbook.theweb3wizard.xyz/agents"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-primary"
                >
                  Browse the Agent Catalogue <ArrowUpRight size={15} />
                </a>
                <a
                  href="https://spellbook.theweb3wizard.xyz/requests/new"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary"
                >
                  Commission Custom Build <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 80 }}>
            <SectionHeading
              eyebrow="USE CASES"
              title="Where an agent earns its place, and where it does not."
              children="Not every problem needs an agent. Each category below states the problem, who feels it, what the agent does, what it refuses to do, and how it could become a scoped client project."
            />
            <div className="usecase-grid">
              {agentUseCases.map((useCase) => (
                <article className="usecase-card" key={useCase.title}>
                  <h3>{useCase.title}</h3>
                  <p><strong>The problem:</strong> {useCase.problem}</p>
                  <p><strong>Who feels it:</strong> {useCase.who}</p>
                  <p><strong>What the agent does:</strong> {useCase.does}</p>
                  <p><strong>What it does not do:</strong> {useCase.doesNot}</p>
                  <p className="offer-fit">{useCase.clientAngle}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="split-callout" style={{ marginTop: 80 }}>
            <div>
              <SectionHeading
                eyebrow="ENGAGEMENT"
                title="One agent. Defined scope. Documented behaviour."
                children="Focused agent or integration work can be scoped from $2,000, typically 7–10 days, with behaviour testing, documentation, and handover."
              />
            </div>
            <div className="callout-panel">
              <p className="capability-copy">
                {PRICE_DISCLAIMER}
              </p>
              <div style={{ marginTop: 25, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <ButtonLink href="/start?type=integration-sprint">Discuss an Integration</ButtonLink>
                <a
                  href="https://spellbook.theweb3wizard.xyz/requests/new"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary"
                >
                  Commission on Spellbook <ArrowUpRight size={15} />
                </a>
                <BookFitCallButton />
              </div>
            </div>
          </div>
        </div>
      </div>
      <FinalCtaSection />
    </PageFrame>
  );
}

// ─── Legal Pages ──────────────────────────────────────────────────────────────

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  if (kind === "privacy") {
    return (
      <PageFrame>
        <PageHero
          eyebrow="PRIVACY"
          title="How inquiries and personal information are handled."
          description="A clear explanation of what happens when you submit an inquiry to The Web3 Wizard Labs."
        />
        <div className="page-content">
          <div className="container">
            <div className="legal-copy">
              <h2>What information is collected</h2>
              <p>
                When you submit an inquiry through the contact form on this website, the following
                information is collected: your name, email address, company or project name (optional),
                project URL (optional), a description of your project or problem, your selected
                engagement type, stage, timeline, budget (all optional), and your message about what
                success looks like (optional).
              </p>
              <h2>How inquiry data is handled</h2>
              <p>
                Inquiry submissions are delivered to Khalid Murtala via Telegram notification using
                the Telegram Bot API. <strong>No inquiry data is stored in a database.</strong> The
                submission is transmitted directly from the server to Telegram and is not persisted
                by this website.
              </p>
              <h2>No tracking or analytics beyond Vercel Analytics</h2>
              <p>
                This website uses Vercel Analytics for aggregate, privacy-respecting traffic
                measurement. No advertising trackers, third-party cookies, or behavioural profiling
                tools are used.
              </p>
              <h2>Data retention</h2>
              <p>
                Because inquiry data is not stored in a database on this website, there is no
                structured data retention period. Inquiry data exists only in the Telegram
                notification received by Khalid Murtala.
              </p>
              <h2>Contact</h2>
              <p>
                If you have questions about how your information is handled, contact Khalid Murtala
                directly at{" "}
                <a href="mailto:theweb3wizard00@gmail.com" className="inline-link">
                  theweb3wizard00@gmail.com
                </a>.
              </p>
              <p style={{ marginTop: 32, color: "var( - muted)", fontSize: 13 }}>
                This privacy notice describes the actual data handling of this website as of
                2026-08-19. It should receive appropriate legal review before being relied upon as
                a formal legal document.
              </p>
            </div>
          </div>
        </div>
      </PageFrame>
    );
  }
  return (
    <PageFrame>
      <PageHero
        eyebrow="TERMS"
        title="Clear boundaries for every engagement."
        description="What The Web3 Wizard Labs does, what it does not do, and what every engagement includes and excludes."
      />
      <div className="page-content">
        <div className="container">
          <div className="legal-copy">
            <h2>What these terms cover</h2>
            <p>
              These terms apply to all engagements between The Web3 Wizard Labs (operated by Khalid
              Murtala) and clients or prospective clients. They describe the nature of the work,
              what is explicitly outside scope, and the honest limitations of every engagement.
            </p>
            <h2>What The Web3 Wizard Labs builds</h2>
            <p>
              The Web3 Wizard Labs builds focused MVPs and product capabilities. This includes AI agents,
              Solana applications, dApps, automation tools, Web3 product interfaces, and related
              digital products. The studio does not build entire companies and does not take on
              open-ended or undefined scopes.
            </p>
            <h2>What is explicitly outside scope</h2>
            <p>The following are not services offered by The Web3 Wizard Labs under any engagement:</p>
            <ul>
              <li>Smart-contract security audits or formal security certifications</li>
              <li>Formal penetration testing</li>
              <li>Financial, legal, or investment advice</li>
              <li>Token economics design or financial modelling</li>
              <li>Guarantees of user adoption, product-market fit, or revenue</li>
              <li>Ongoing maintenance without a separately agreed support engagement</li>
              <li>Unlimited revisions or scope expansion beyond agreed deliverables</li>
            </ul>
            <h2>Engagement scope and deliverables</h2>
            <p>
              The specific scope, deliverables, timeline, and fees for each engagement are agreed
              in writing before work begins. No work is started on the basis of a verbal agreement
              alone. Known limitations are documented and communicated at handover.
            </p>
            <h2>Personal projects in the portfolio</h2>
            <p>
              The projects shown in the Work section of this website are founder-built personal
              projects by Khalid Murtala. They are not client case studies. No personal project is
              presented as evidence of a client engagement.
            </p>
            <p style={{ marginTop: 32, color: "var( - muted)", fontSize: 13 }}>
              These terms describe the operating principles of The Web3 Wizard Labs as of 2026-08-19.
              They should receive appropriate legal review before being relied upon as a formal
              contractual document.
            </p>
          </div>
        </div>
      </div>
    </PageFrame>
  );
}

// ─── 404 Not Found Page ───────────────────────────────────────────────────────

export function NotFoundPage() {
  return (
    <PageFrame>
      <div className="page-content notfound-content">
        <div className="container notfound-wrap">
          <span className="notfound-ghost" aria-hidden="true">404</span>
          <span className="eyebrow">404</span>
          <h1 className="notfound-title">
            That page is not here.
          </h1>
          <p className="notfound-copy">
            The page you were looking for does not exist or may have moved.
          </p>
          <div className="notfound-actions">
            <ButtonLink href="/">Go home</ButtonLink>
            <ButtonLink href="/work" variant="secondary">View the work</ButtonLink>
          </div>
        </div>
      </div>
    </PageFrame>
  );
}


// ─── Trust & Operational Security Page ────────────────────────────────────────

export function TrustPage() {
  return (
    <PageFrame>
      <PageHero
        eyebrow="OPERATIONAL INTEGRITY & RISK CONTROL"
        title="How The Web3 Wizard Handles Security, Permissions, and Failure"
        description="A transparent explanation of who does the work, what permissions are used, what is never requested, and what happens when an automated system encounters an edge case."
      >
        <div className="hero-actions">
          <ButtonLink href="/start">Book a Fit Call</ButtonLink>
          <ButtonLink href="/founding-deployments" variant="secondary">View Founding Deployments</ButtonLink>
        </div>
      </PageHero>

      <div className="page-content">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="trust-section-card">
            <h3>1. Who Does the Work?</h3>
            <p>
              Khalid Murtala personally directs the architecture, writes the critical integration logic,
              runs the integration tests, and manages the client handover. There are no junior agency subcontractors
              or outsourced development pools. When you talk to The Web3 Wizard, you are speaking directly with the engineer who builds the system.
            </p>
          </div>

          <div className="trust-section-card">
            <h3>2. What Does AI Do (and Not Do)?</h3>
            <p>
              AI accelerates research, scaffolding, documentation generation, and unit test suites. 
              However, artificial intelligence is strictly a tool of leverage, never an unsupervised decision maker.
              Khalid verifies every prompt boundary, inspects every contract interaction, and remains fully accountable for what gets delivered.
            </p>
          </div>

          <div className="trust-section-card">
            <h3>3. What Permissions Are Used?</h3>
            <p>
              All systems follow the principle of least-privilege:
            </p>
            <ul>
              <li><strong>Read-only RPC endpoints:</strong> For on-chain event subscriptions and balance lookups.</li>
              <li><strong>Scoped bot tokens:</strong> Delete and restrict permissions for moderation bots; never administrative ownership.</li>
              <li><strong>Authenticated webhooks:</strong> Secured with secret verification headers (such as Telegram secret tokens) and Redis rate limiters.</li>
              <li><strong>Safe multisig proposals:</strong> Automated services only propose transactions via the Safe API. Human signers execute on-chain via hardware wallets.</li>
            </ul>
          </div>

          <div className="trust-section-card">
            <h3>4. What Is NEVER Requested or Stored?</h3>
            <p style={{ color: "var( - green)", fontWeight: 600 }}>
              Zero Private-Key Custody Policy:
            </p>
            <ul>
              <li>We never ask for, hold, or store seed phrases or private keys.</li>
              <li>We never request unrestricted wallet access or master administrator rights in communities.</li>
              <li>If an agent requires gas for micro-transactions, it operates using a disposable burner wallet with programmatic spending caps funded only for 24 hours of operation.</li>
            </ul>
          </div>

          <div className="trust-section-card">
            <h3>5. What Happens If an Automated System Fails?</h3>
            <p>
              Every production agent is designed defensively for failure:
            </p>
            <ul>
              <li><strong>Deterministic Fallback:</strong> If an AI model returns low confidence or an ambiguous score, generation is muted and routed to human moderators.</li>
              <li><strong>Circuit Breakers:</strong> API tool executions are capped at three calls per request to prevent recursive loops and rate-limit spikes.</li>
              <li><strong>Instant Logging:</strong> Unhandled exceptions trigger immediate alerts to your private team channels.</li>
            </ul>
          </div>

          <div className="trust-section-card">
            <h3>6. What Is Explicitly Not Offered?</h3>
            <p>
              We believe in honest boundaries:
            </p>
            <ul>
              <li>No formal smart-contract security audits or mathematical invariant verification.</li>
              <li>No financial or investment advice.</li>
              <li>No guaranteed investment returns or promises of token market performance.</li>
              <li>No claims that AI decisions are infallible.</li>
            </ul>
          </div>

          <div style={{ marginTop: 40, textAlign: "center" }}>
            <h2>Ready to discuss a secure deployment?</h2>
            <p style={{ color: "var( - muted)", marginBottom: 24 }}>
              Schedule a 20-minute fit call to review your operational bottleneck and verify permissions.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <ButtonLink href="/start">Start a Conversation</ButtonLink>
              <BookFitCallButton />
            </div>
          </div>
        </div>
      </div>
    </PageFrame>
  );
}

// ─── Founding Deployments Programme Page ───────────────────────────────────────

export function FoundingDeploymentsPage() {
  return (
    <PageFrame>
      <PageHero
        eyebrow="FOUNDING COHORT · 5 SLOTS AVAILABLE"
        title="The Founding Deployment Programme"
        description="We are opening five tightly scoped deployment slots for Web3 protocols, DAOs, and crypto startups with a specific operational bottleneck. Fixed scope, rapid delivery, discounted rate, and full source-code ownership in exchange for documented results."
      >
        <div className="hero-actions">
          <ButtonLink href="/start?type=founding-deployment">Apply for a Slot</ButtonLink>
          <ButtonLink href="/trust" variant="secondary">Review Security & Trust</ButtonLink>
        </div>
      </PageHero>

      <div className="page-content">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="founding-slots-banner" style={{ marginTop: 0, marginBottom: 32 }}>
            <div className="cohort-badge">Cohort Status: 5 Slots Available</div>
            <h3 style={{ margin: "0 0 12px", color: "var( - foreground)" }}>
              Why We Are Offering Founding Deployments
            </h3>
            <p style={{ margin: 0, color: "var( - muted)", lineHeight: 1.6 }}>
              The public portfolio on this website is founder-built by design. To establish our first public client case studies,
              we are offering preferential pricing ($1,200 to $2,500) to five selected teams in exchange for transparent before-and-after operational metrics.
            </p>
          </div>

          <div className="trust-section-card">
            <h3>What Each Founding Customer Receives</h3>
            <ul>
              <li><strong>One defined operational problem:</strong> Phishing raid shield, Safe payout batching, support agent, or wallet monitoring.</li>
              <li><strong>Rapid delivery target:</strong> Staging deployment delivered within 48 to 72 hours of technical intake.</li>
              <li><strong>Full source-code ownership:</strong> Private GitHub repository transfer, deployment scripts, and runbooks. You own the code forever.</li>
              <li><strong>Zero private-key custody:</strong> Built to your existing multisig or scoped bot tokens.</li>
              <li><strong>30-day bug-fix guarantee:</strong> Active post-deployment coverage for the agreed scope.</li>
              <li><strong>Documented case study:</strong> A professional before-and-after report measuring hours saved and incidents resolved.</li>
            </ul>
          </div>

          <div className="trust-section-card">
            <h3>Candidate Selection Criteria</h3>
            <p>To qualify for a founding deployment slot, your team should have:</p>
            <ul>
              <li>An active Web3 protocol, DAO, NFT community, or crypto startup with real users or transactions.</li>
              <li>A clearly defined, painful bottleneck (e.g. moderators spending 20 hours a week answering repetitive questions, or recurring payroll spreadsheet errors).</li>
              <li>A designated technical or operational lead authorized to test and review the staging build.</li>
              <li>Willingness to participate in a 30-day case study (anonymized if required for protocol security).</li>
            </ul>
          </div>

          <div className="trust-section-card">
            <h3>Founding Deployment Pricing</h3>
            <p style={{ color: "var( - muted)", marginBottom: 16 }}>
              One-off fixed pricing for the 5 founding slots (50% upfront to start, 50% on verified handover; zero monthly fee from us, client covers own API/hosting keys):
            </p>
            <ul>
              <li><strong>Community Phishing & Raid Shield:</strong> $1,200 (Standard: $1,800)</li>
              <li><strong>Safe Multisig Payout Automation:</strong> $1,600 (Standard: $2,400)</li>
              <li><strong>Verified Documentation Support Agent:</strong> $1,400 (Standard: $2,000)</li>
              <li><strong>Custom On-Chain Intelligence Pipeline:</strong> $2,000 to $2,500 (Standard: $3,500+)</li>
            </ul>
          </div>

          <div style={{ marginTop: 40, textAlign: "center" }}>
            <h2>Apply for a Founding Deployment Slot</h2>
            <p style={{ color: "var( - muted)", marginBottom: 24 }}>
              Submit your project details. Khalid reviews every submission personally within two business days.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <ButtonLink href="/start?type=founding-deployment">Submit Your Application</ButtonLink>
              <BookFitCallButton />
            </div>
          </div>
        </div>
      </div>
    </PageFrame>
  );
}
