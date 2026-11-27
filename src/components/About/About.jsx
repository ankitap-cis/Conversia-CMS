import Link from "next/link";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/ButtonLink";
import styles from "./About.module.css";

const beliefs = [
  ["handshake", "Partnership, not a software drop", "We co-create solutions around each customer’s workflows. No one-size-fits-all: every engagement starts from your priorities."],
  ["stethoscope", "Healthcare depth, practical AI", "Built by an operator who knows evidence, claims, compliance, and how healthcare commercial teams really work."],
  ["layers", "Your intelligence is the advantage", "Generic AI gives everyone the same starting point. We build on what only your organization knows."],
  ["target", "Measured by outcomes", "We define success with you up front, in business results, not usage alone."],
];

const trustItems = [
  ["cloud", "AWS-hosted"],
  ["key-round", "Controlled access"],
  ["boxes", "Customer data isolated by organization"],
  ["lock", "Encryption protections"],
  ["shield-check", "Customer content is not used to train public models"],
];

const industries = ["Medical Devices", "Pharmaceuticals & Biotechnology", "Digital Health", "Life Science Technologies & Instruments"];

const waysOfWorking = [
  ["layout-grid", "The Conversia AI Platform", "Capabilities that help teams prepare, practice, and perform, grounded in your company intelligence.", "/platform"],
  ["layers", "Company Intelligence System", "How we capture, codify, and activate what makes your organization effective.", "/platform/company-intelligence-system"],
  ["handshake", "Services", "Platform Services, AI Enablement Partner Services, and Commercialization Support.", "/services"],
];

function Hero() {
  return (
    <section className="hero">
      <Container>
        <div>
          <p className="eyebrow">About Conversia</p>
          <h1>Better commercial execution, so healthcare innovation reaches patients faster.</h1>
          <p className="hero-lead">Conversia AI helps MedTech and life sciences companies capture their best commercial practices and put them to work in AI-powered workflows teams use every day.</p>
          <div className="actions">
            <ButtonLink size="large" href="/contact?intent=opportunity&source=about&section=hero">Explore AI Opportunities</ButtonLink>
            <a className="arrow" href="#about-founder">Meet the founder</a>
          </div>
        </div>
        <div className={styles.mission}>
          <p className={styles.missionLabel}><Icon name="target" />Our mission</p>
          <p className={styles.missionText}>Help healthcare technology companies make their best commercial expertise part of everyday work.</p>
          <p className={styles.missionLabel}><Icon name="flag" />Founded</p>
          <p className={styles.missionText}>2025 · Lexington, Massachusetts</p>
        </div>
      </Container>
    </section>
  );
}

function Story() {
  return (
    <section className="surface-subtle">
      <Container>
        <div className={styles.story}>
          <SectionHeading eyebrow="Why Conversia exists" title="The best commercial expertise rarely reaches everyone who needs it." />
          <div className={styles.storyText}>
            <p>Most healthcare technology companies already know what great commercial execution looks like. The problem is that this knowledge doesn&apos;t live in one place.</p>
            <p>It is scattered across leaders, top performers, approved content, training, customer insights, and slide decks. Some of the most valuable judgment has never been written down.</p>
            <p>So a few people perform brilliantly. Everyone else learns slowly, by trial and error, often in front of customers.</p>
            <p><b>AI makes a different path possible.</b> Conversia captures what great looks like inside each company and turns it into AI-powered workflows. Sales, marketing, and training teams use them to prepare, practice, and perform when it matters most.</p>
            <p className={styles.goal}>The goal is simple: <b>Win More. Ramp Faster. Scale Smarter.</b> Without growing headcount at the same rate.</p>
            <div className={styles.why}><p>Why it matters</p><p>When commercial teams perform at their best, providers gain confidence and patients get access to life-changing technology sooner.</p></div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Beliefs() {
  return (
    <section>
      <Container>
        <SectionHeading eyebrow="What we believe" title="Four principles behind how we work." />
        <div className="grid-2 mt-10">
          {beliefs.map(([icon, title, description], index) => (
            <article className={`${styles.belief} ${index === 2 ? styles.beliefHighlight : ""}`} key={title}>
              <IconBadge tone={index === 2 ? "neutral" : "purple"}><Icon name={icon} /></IconBadge>
              <h3>{title}</h3>
              <p>{description}</p>
              {index === 2 ? <Link className="arrow" href="/platform/company-intelligence-system">How Conversia complements general-purpose AI</Link> : null}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Founder() {
  return (
    <section className="surface-subtle" id="about-founder">
      <Container>
        <div className={styles.founder}>
          <div className={styles.founderMark} aria-hidden="true">JM</div>
          <div className={styles.founderBody}>
            <p className="eyebrow">Leadership</p>
            <h2>Jose Molina</h2>
            <p className={styles.role}>Founder and CEO</p>
            <div className={styles.stats}>
              <p><b>20+</b><span>years leading product, marketing, and commercial teams</span></p>
              <p><b>15+</b><span>products launched across medical devices, software, connected health, and AI</span></p>
            </div>
            <p>Jose has spent 20+ years leading product, marketing, and commercial teams at Johnson &amp; Johnson, Medtronic, Fresenius Medical Care / NxStage, and GE Healthcare.</p>
            <p>Everywhere, he saw the same pattern. Companies had the knowledge to win. Most of their people just couldn&apos;t reach it.</p>
            <p>At Abiomed, part of Johnson &amp; Johnson, it became impossible to ignore. The best reps prepared for interventional cardiologists in ways their peers rarely got to learn. Their edge was real and repeatable, yet almost invisible to the rest of the team.</p>
            <p className={styles.founderQuote}>What if that collective intelligence were available to everyone, at the moment they needed it?</p>
            <p>The question led him to build a GenAI field-enablement solution at J&amp;J, adopted across multiple divisions. In 2025, it led him to found Conversia AI.</p>
            <p>Today, he works hands-on with commercial leaders to capture what great looks like and turn it into everyday execution.</p>
            <ul className={styles.founderMeta}>
              <li><b>Experience</b>Johnson &amp; Johnson / Abiomed · Medtronic · Fresenius Medical Care / NxStage · GE Healthcare</li>
              <li><b>Education and base</b>Kellogg MBA · BS, Industrial Engineering · Based in the Boston area</li>
            </ul>
            <a className="arrow" href="https://www.linkedin.com/in/josegmolina/" target="_blank" rel="noopener noreferrer">Connect with Jose on LinkedIn</a>
          </div>
        </div>
      </Container>
    </section>
  );
}

function HowWeWork() {
  return (
    <section>
      <Container>
        <SectionHeading eyebrow="How we work" title="One partner across technology and commercial execution." description="Explore the platform, the method behind it, and the services that help teams put it to work." />
        <div className="grid-3 mt-10">
          {waysOfWorking.map(([icon, title, description, href]) => <Link className={styles.workCard} href={href} key={title}><IconBadge><Icon name={icon} /></IconBadge><h3>{title}</h3><p>{description}</p></Link>)}
        </div>
      </Container>
    </section>
  );
}

function Trust() {
  return (
    <section className="surface-subtle">
      <Container>
        <p className="strip-l">Designed for trusted everyday use</p>
        <ul className="trust-band" aria-label="Designed for trusted everyday use">
          {trustItems.map(([icon, label]) => <li key={label}><span className="tb-ic"><Icon name={icon} /></span>{label}</li>)}
        </ul>
        <div className={styles.industries}><b>Built for</b>{industries.map((industry) => <span key={industry}>{industry}</span>)}</div>
      </Container>
    </section>
  );
}

export default function About() {
  return (
    <main className={styles.page}>
      <Hero />
      <Story />
      <Beliefs />
      <Founder />
      <HowWeWork />
      <Trust />
      <section className={`surface-brand cta ${styles.closing}`}>
        <Container>
          <h2>Start with the priority that matters most.</h2>
          <p>Bring us one commercial priority. We will show where AI and your company intelligence could make the biggest difference.</p>
          <ButtonLink size="large" variant="inverse" href="/contact?intent=opportunity&source=about&section=closing">Explore AI Opportunities</ButtonLink>
        </Container>
      </section>
    </main>
  );
}
