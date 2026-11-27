import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./CompanyIntelligenceSystem.module.css";

const alignment = [
  ["zap", "Both help people prepare, write, analyze, and decide faster."],
  ["users", "Both work better with company context. Neither replaces human judgment."],
  ["shield-check", "Both need secure deployment and real adoption to deliver value."],
];

const comparison = [
  ["Scope", "Broad: any task, any function", "Focused: the commercial workflows that drive your priorities"],
  ["Company knowledge", "Teams can connect documents and build custom assistants. Capturing what top performers do is left to each team.", "Captures documented and undocumented expertise, benchmarks industry practice, and codifies it into decision rules, standards, and guardrails"],
  ["Content guardrails", "Accuracy depends on the sources and prompts each user provides", "Grounded in your approved content, designed to keep responses on-message and compliant"],
  ["User experience", "Open-ended: each user decides what to ask and what context to give", "Guided workflows built for field teams, with little prompting skill required"],
  ["Implementation", "Usually led by IT with business champions", "Led by specialists in AI and healthcare commercialization, starting with outcomes and workflow assessments"],
  ["Adoption", "Varies with individual initiative and internal enablement", "Hands-on onboarding, office hours, shared use cases, and ongoing reinforcement and optimization"],
  ["Success measures", "Usage and time saved across the enterprise", "Business outcomes defined with you up front"],
  ["Strongest at", "Breadth and flexibility", "Consistency, depth, and measurable impact in critical commercial work"],
];

const captureSources = [
  ["building-2", "What the company says", ["Strategy", "Approved Content"]],
  ["users", "What your best people know", ["Expert Know-how", "Proven Practices"]],
  ["globe", "What customers and the market teach you", ["Customer Insights"]],
];

const outcomes = [
  ["trophy", "Win More", "Support stronger preparation, customer conversations, and follow-through."],
  ["trending-up", "Ramp Faster", "Reinforce knowledge, practice, feedback, and demonstrated readiness."],
  ["expand", "Scale Smarter", "Extend expertise, coaching, and repeatable workflows across more people."],
];

function HeroSection() {
  return (
    <section className="hero">
      <Container wide>
        <header className="sh center mx-auto">
          <p className="eyebrow">Company Intelligence System</p>
          <h1>Turn what your organization knows into how your organization works.</h1>
          <p className="lead mx-auto">
            Conversia captures your strategy, approved content, customer insights, expert know-how, and proven practices,
            then turns them into clear standards and practical AI workflows teams use every day.
          </p>
          <div className="actions justify-center">
            <Link className="btn lg" href="/contact?intent=demo&source=company-intelligence-system&section=hero">Request a Demo</Link>
            <Link className="arrow" href="/platform">Explore the Platform</Link>
          </div>
        </header>
        <figure className={styles.circuit} role="img" aria-label="Company intelligence is captured and codified, activated through Prepare, Practice, and Perform, and continuously enabled, observed, and improved.">
          <Image src="/d2.png" alt="" width={1500} height={900} sizes="(max-width: 1024px) 100vw, 1200px" priority />
        </figure>
      </Container>
    </section>
  );
}

function AdvantageSection() {
  return (
    <section className="surface-subtle">
      <Container>
        <SectionHeading
          eyebrow="How Conversia complements general-purpose AI"
          title="Generic AI raises the baseline. Company intelligence creates advantage."
          description="Enterprise AI assistants help people draft, summarize, analyze, and research across almost any task. Conversia focuses on a narrower, high-stakes layer: applying your strategy, approved content, customer insights, expert know-how, and proven practices consistently across commercial work."
        />
        <p className="pull">General-purpose AI makes every employee more productive. Conversia helps your commercial team perform the way your best people do.</p>

        <div className={styles.align}>
          <p className="strip-l">Where we align</p>
          <ul>
            {alignment.map(([icon, text]) => (
              <li key={text}><Icon name={icon} />{text}</li>
            ))}
          </ul>
        </div>

        <div className={styles.comparison}>
          <div className={styles.comparisonHead}><span>Dimension</span><span>Enterprise AI assistants</span><span>Conversia AI</span></div>
          {comparison.map(([label, general, conversia]) => (
            <div className={styles.comparisonRow} key={label}>
              <strong>{label}</strong>
              <p><span>Enterprise AI assistants</span>{general}</p>
              <p className={styles.conversiaValue}><span>Conversia AI</span>{conversia}</p>
            </div>
          ))}
        </div>

        <div className={styles.complementary}>
          <IconBadge tone="rust"><Icon name="stethoscope" /></IconBadge>
          <div>
            <h3>Complementary, not either/or</h3>
            <p>Every operating room stocks general instruments. Cardiac cases still call for a dedicated kit, because the stakes justify precision. Enterprise AI assistants are the instrument tray your whole organization uses. Conversia is the specialized kit for the commercial moments that define your results.</p>
            <p className="pull">The question is not whether your team has AI. It is whether AI is improving the work that matters most.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function CaptureSection() {
  return (
    <section>
      <Container>
        <article className={styles.stage}>
          <header className={styles.stageHeader}><span>1</span><div><p className="ps-stage">Capture</p><h2>Capture what great execution looks like.</h2><p>Some knowledge is documented. Some lives in experienced people. Some is learned from customers and the market. Conversia brings it together through an AI-assisted, expert-led process.</p></div></header>
          <div className={styles.captureGrid}>
            {captureSources.map(([icon, title, chips]) => (
              <div className={styles.captureCard} key={title}><h3><Icon name={icon} />{title}</h3><ul>{chips.map((chip) => <li key={chip}>{chip}</li>)}</ul></div>
            ))}
            <div className={styles.captureArrow} aria-hidden="true">→</div>
            <div className={styles.captureOutput}><h3>What great looks like</h3><ul><li>What to do</li><li>What to say</li><li>How to decide</li><li>How to handle challenges</li><li>How to coach and improve</li></ul></div>
          </div>
        </article>
      </Container>
    </section>
  );
}

function CodifySection() {
  return (
    <section className="surface-subtle">
      <Container>
        <article className={styles.stage}>
          <header className={styles.stageHeader}><span>2</span><div><p className="ps-stage">Codify</p><h2>One shared standard. Clear for people. Structured for AI.</h2><p>Capturing expertise is valuable. It becomes operational when people can apply it consistently and AI can follow it reliably.</p></div></header>
          <div className={styles.codifyGrid}>
            <div className={styles.codifyPanel}><h3>Make knowledge usable</h3><ol><li><b>Clarify</b><span>Simplify what effective execution requires.</span></li><li><b>Structure</b><span>Define steps, inputs, outputs, and roles.</span></li><li><b>Standardize</b><span>Set rules, guidance, and performance standards.</span></li><li><b>Guide AI</b><span>Translate proven practices into approved instructions.</span></li></ol></div>
            <div className={styles.codifyPanel + " " + styles.intelligencePanel}><h3><Icon name="layers" />Your company intelligence</h3><ul><li>Playbooks and SOPs</li><li>Company and team context</li><li>AI instructions and guardrails</li><li>Performance and coaching standards</li></ul></div>
          </div>
        </article>
        <div className={styles.trustBand}><p className="strip-l">Protect the intelligence behind the work</p><ul className="trust-band"><li><IconBadge tone="neutral"><Icon name="cloud" /></IconBadge>AWS-hosted</li><li><IconBadge tone="neutral"><Icon name="key-round" /></IconBadge>Controlled access</li><li><IconBadge tone="neutral"><Icon name="boxes" /></IconBadge>Customer data isolated by organization</li><li><IconBadge tone="neutral"><Icon name="lock" /></IconBadge>Encryption protections</li><li><IconBadge tone="neutral"><Icon name="shield-check" /></IconBadge>Customer content is not used to train public models</li></ul></div>
      </Container>
    </section>
  );
}

function ActivateSection() {
  return (
    <section>
      <Container>
        <article className={styles.stage}>
          <header className={styles.stageHeader}><span>3</span><div><p className="ps-stage">Activate and improve</p><h2>Put company intelligence where the work actually happens.</h2><p>The value of company intelligence comes from using it in real decisions, conversations, preparation, and execution. Conversia applies it across the work, then improves it from real use.</p></div></header>
          <div className={styles.activateGrid}><div><Icon name="layers" /><h3>Activate</h3><p>Put company-specific guidance into how teams prepare, practice, and perform.</p></div><div className={styles.loop}><span>Enable</span><span>Observe</span><span>Improve</span><strong>Measure<br />business impact</strong></div></div>
        </article>
        <div className="after-action mt-8"><Link className="arrow" href="/platform">Explore the Platform</Link></div>
      </Container>
    </section>
  );
}

function OutcomesSection() {
  return (
    <section className="surface-subtle">
      <Container>
        <SectionHeading eyebrow="Intended business value" title="Improve continuously. Execute better at scale." centered />
        <div className="pillars">
          {outcomes.map(([icon, title, description]) => (
            <div className="pillar" key={title}><IconBadge><Icon name={icon} /></IconBadge><h3>{title}</h3><p className="def">{description}</p></div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function PartnershipSection() {
  return (
    <section>
      <Container>
        <SectionHeading eyebrow="An embedded partnership" title="Technology where it fits. Hands-on partnership where it matters." description="Conversia combines a commercial AI platform with hands-on AI enablement. We work with your teams to capture and redesign workflows, configure solutions, enable adoption, and keep improving performance." />
        <div className={styles.responsibility}><div><IconBadge><Icon name="users" /></IconBadge><p><strong>Your team</strong>Sets the priorities and validates what great looks like.</p></div><div><IconBadge tone="rust"><Icon name="handshake" /></IconBadge><p><strong>Conversia</strong>Captures, codifies, configures, enables, and continuously improves the system.</p></div></div>
        <Link className="arrow mt-8 inline-block" href="/services#platform-services">Explore Platform Services</Link>
      </Container>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="surface-brand cta">
      <Container>
        <h2>Turn your company intelligence into everyday execution.</h2>
        <p>See how Conversia can help capture what makes your organization effective and put it to work across the commercial team.</p>
        <Link className="btn lg" href="/contact?intent=demo&source=company-intelligence-system&section=closing">Request a Demo</Link>
      </Container>
    </section>
  );
}

export default function CompanyIntelligenceSystem() {
  return (
    <div className={styles.scope}>
      <HeroSection /><AdvantageSection /><CaptureSection /><CodifySection /><ActivateSection /><OutcomesSection /><PartnershipSection /><ClosingSection />
    </div>
  );
}
