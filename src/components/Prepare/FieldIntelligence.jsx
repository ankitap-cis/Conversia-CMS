import Link from "next/link";
import {
  Activity,
  CalendarCheck,
  FileSearch,
  Globe,
  Layers,
  Lightbulb,
  Mail,
  Map,
  MessageSquare,
  Radar,
  Send,
  Users,
} from "lucide-react";

const iconProps = {
  size: 20,
  strokeWidth: 1.8,
  "aria-hidden": "true",
  focusable: "false",
};

function HeroSection() {
  return (
    <section id="field-intelligence" className="hero cap-hero">
      <div className="container">
        <div>
          <div className="cap-lockup">
            <span className="cap-ic" aria-hidden="true"><Radar {...iconProps} /></span>
            <p className="cap-name">Field Intelligence</p>
          </div>
          <h1>Turn account research into commercial advantage.</h1>
          <p className="hero-lead">Surface account signals and key stakeholders from public web and social sources, framed around your commercial objective.</p>
          <div className="actions">
            <a className="btn lg" href="/contact?intent=demo&source=field-intelligence&section=hero">Request a Demo</a>
            <a className="arrow" href="#fi-how">See how it works</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="browser">
            <div className="browser-bar"><i /><i /><i /><span>Field Intelligence</span></div>
            <div className="mock">
              <div className="rep-meta">
                <span className="tag">Regional health system</span>
                <span className="tag">Objective: meeting prep</span>
              </div>
              <div className="rep-sec">
                <h5>What is changing</h5>
                <ul><li>New outpatient imaging center announced for next spring.</li><li>System-wide focus on reducing follow-up delays.</li></ul>
              </div>
              <div className="rep-sec">
                <h5>Who matters</h5>
                <ul><li>Chief medical officer, appointed this year</li><li>Director of imaging services</li></ul>
              </div>
              <div className="rep-sec">
                <h5>Why it matters</h5>
                Expansion plans and the follow-up focus both connect to your evaluation proposal.
              </div>
              <div className="rep-sec">
                <h5>Areas of attention</h5>
                <ul><li>Ask how the new center changes referral patterns.</li></ul>
              </div>
            </div>
            <div className="mock-src"><b><Layers {...iconProps} /> Grounded in</b><span>Account strategy</span><span>Target stakeholder roles</span><span>Your value story</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChallengeSection() {
  const cards = [
    { icon: Activity, title: "What is changing?", description: "Surface developments that may affect the account, customer priorities, or your commercial approach." },
    { icon: Users, title: "Who matters?", description: "Identify relevant stakeholders and roles where that information is publicly available." },
    { icon: Lightbulb, title: "Why does it matter?", description: "Connect findings to the commercial objective instead of leaving the seller with another collection of search results." },
  ];
  return (
    <section id="fi-challenge" className="surface-subtle">
      <div className="container">
        <div className="sh">
          <div className="eyebrow">From information to insight</div>
          <h2>The challenge is not finding information. It is knowing what matters.</h2>
          <p>Important account information is scattered across the public web. Finding it takes time. Deciding what is relevant to an opportunity, stakeholder, or customer conversation requires even more judgment.</p>
          <p className="pull">Field Intelligence helps separate useful signals from background noise.</p>
        </div>
        <div className="grid-3">
          {cards.map(({ icon: Icon, title, description }) => (
            <article className="icard-v" key={title}>
              <span className="chip-ic"><Icon {...iconProps} /></span><h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowSection() {
  const steps = [
    { color: "p1", title: "Define the objective", description: "Start with the commercial task. Prepare for a meeting. Understand an account. Plan outreach. Explore a stakeholder or opportunity." },
    { color: "p3", title: "Search broadly", description: "Field Intelligence conducts dozens of web and public social searches to uncover relevant account signals and stakeholder information." },
    { color: "p5", title: "Focus the findings", description: "Conversia organizes the findings into a report tailored to the seller's objective, highlighting information useful for planning, personalization, and preparation." },
  ];
  return (
    <section id="fi-how">
      <div className="container">
        <div className="sh">
          <div className="eyebrow">Purpose-built research</div>
          <h2>Start with the commercial objective. Research from there.</h2>
          <p>Field Intelligence is designed around what the user is trying to accomplish, not around an open-ended search.</p>
        </div>
        <ol className="steps prog">
          {steps.map(({ color, title, description }, index) => (
            <li className="step" key={title}><span className={`snum ${color}`}>{`0${index + 1}`}</span><h3>{title}</h3><p>{description}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ContextSection() {
  return (
    <section id="fi-context" className="surface-subtle">
      <div className="container">
        <div className="sh center">
          <div className="eyebrow">Company-specific intelligence</div>
          <h2>External intelligence is more useful when it understands your commercial context.</h2>
          <p className="lead">Generic research tools can help find information. Conversia combines external account signals with the company-specific intelligence behind your commercial execution.</p>
        </div>
        <div className="merge-flow" role="group" aria-label="External account signals combine with company intelligence in Field Intelligence to support commercial action.">
          <div className="mf-inputs">
            <div className="fpanel f-you">
              <p className="flabel">External account signals</p>
              <ul className="fin">
                <li><span className="fic"><Activity {...iconProps} /></span><div><h3>Account developments</h3><p>What is changing at the account.</p></div></li>
                <li><span className="fic"><Users {...iconProps} /></span><div><h3>Stakeholders</h3><p>Relevant roles, where publicly available.</p></div></li>
                <li><span className="fic"><Globe {...iconProps} /></span><div><h3>Public web and social sources</h3><p>Searched around your objective.</p></div></li>
              </ul>
            </div>
            <div className="fplus" aria-hidden="true">+</div>
            <div className="fpanel f-ci">
              <p className="flabel"><Layers {...iconProps} /> Your company intelligence</p>
              <ul className="ci-rows">
                <li className="em"><div>Strategy<small>Account strategy, playbooks, and decision rules</small></div></li>
                <li>Approved Content</li>
                <li className="em"><div>Customer Insights<small>What you already know about customers and markets</small></div></li>
                <li>Expert Know-how</li><li>Proven Practices</li>
              </ul>
            </div>
          </div>
          <div className="mf-merge" aria-hidden="true" />
          <div className="fnode f-cap"><span className="cap-ic inv" aria-hidden="true"><Radar {...iconProps} /></span><strong>Field Intelligence</strong></div>
          <div className="mf-down" aria-hidden="true" />
          <div className="fnode f-out"><strong>Commercial action</strong></div>
          <p className="mf-close"><strong>The result is not another collection of links.</strong> It is research framed around how your organization prepares, communicates, and engages customers.</p>
        </div>
      </div>
    </section>
  );
}

function ApplicationsSection() {
  const cards = [
    { icon: Map, title: "Account planning", description: "Identify developments, stakeholders, and signals that may influence account priorities or strategy." },
    { icon: CalendarCheck, title: "Customer meeting preparation", description: "Enter conversations with more current context and stronger questions about what may matter to the customer." },
    { icon: Send, title: "Personalized outreach", description: "Use relevant account developments to make prospecting and engagement more specific to the customer situation." },
    { icon: MessageSquare, title: "Opportunity and account coaching", description: "Give managers and sellers a more informed starting point for discussing account priorities and next actions." },
    { icon: Activity, title: "Market and customer insight", description: "Help marketing, training, and commercial teams identify customer, competitor, and market developments relevant to their work." },
  ];
  return (
    <section id="fi-applications">
      <div className="container">
        <div className="sh">
          <div className="eyebrow">In the flow of commercial work</div>
          <h2>Better intelligence before the next move.</h2>
          <p>Field Intelligence can support recurring commercial situations without requiring sellers to start their research from scratch.</p>
        </div>
        <div className="grid-3">
          {cards.map(({ icon: Icon, title, description }) => (
            <article className="icard-v warm" key={title}><span className="chip-ic"><Icon {...iconProps} /></span><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValueSection() {
  const outcomes = [
    ["Less manual research", "Reduce the time spent searching across the public web for account context."],
    ["More relevant preparation", "Enter conversations with current context and stronger questions."],
    ["Sharper personalization", "Use timely account signals to make planning and outreach more specific."],
    ["More time with customers", "Spend field time engaging customers instead of searching for information."],
  ];
  return (
    <section id="fi-value" className="surface-subtle">
      <div className="container">
        <div className="sh"><div className="eyebrow">Outcomes</div><h2>Spend less time searching. More time acting on what matters.</h2></div>
        <div className="grid-4">{outcomes.map(([title, description]) => <article className="info" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div>
    </section>
  );
}

function ProofSection() {
  return (
    <section aria-label="Customer proof" className="bg-surface-tint px-6 py-12">
      <div className="mx-auto max-w-2xl rounded-lg border border-dashed border-[#c98a12] bg-white px-6 py-5 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#8a5d00]">Proof placeholder</p>
        <p className="mt-2 text-sm text-brand-ink">A customer quote about Field Intelligence will go here once Jose assigns one.</p>
      </div>
    </section>
  );
}

function WorksSection() {
  const cards = [
    { icon: FileSearch, label: "Make sense of what you found", name: "Analyst", href: "/prepare/analyst", description: "Turns complex clinical, economic, and commercial information into practical insights." },
    { icon: CalendarCheck, label: "Turn it into a plan", name: "Pre-Call Plan", href: "/prepare/pre-call-plan", description: "Turns opportunity context into messages, questions, and next steps." },
    { icon: Mail, label: "Reach out with relevance", name: "Customer Communications", href: "/perform/customer-communications", description: "Drafts tailored outreach and follow-up across email, text, and voicemail." },
  ];
  return (
    <section id="fi-works" className="works">
      <div className="container">
        <div className="w-head">
          <h2>Works with</h2>
          <ul className="w-cats" aria-label="Conversia platform categories"><li aria-current="true">Prepare</li><li>Practice</li><li>Perform</li><li className="sep" aria-hidden="true">|</li><li>Enable</li></ul>
          <p className="w-note">Field Intelligence is part of Prepare.</p>
        </div>
        <div className="wcards">{cards.map(({ icon: Icon, label, name, href, description }) => <Link className="wcard" href={href} key={name}><span className="w-rel">{label}</span><span className="w-name"><Icon {...iconProps} />{name}</span><span className="w-desc">{description}</span></Link>)}</div>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="surface-brand cta" id="fi-get-started">
      <div className="container">
        <h2>Put better account intelligence into the flow of commercial work.</h2>
        <p>See how Field Intelligence turns public account signals and company intelligence into focused preparation.</p>
        <a className="btn lg" href="/contact?intent=demo&source=field-intelligence&section=closing">Request a Demo</a>
      </div>
    </section>
  );
}

export default function FieldIntelligence() {
  return <><HeroSection /><ChallengeSection /><HowSection /><ContextSection /><ApplicationsSection /><ValueSection /><ProofSection /><WorksSection /><ClosingSection /></>;
}
