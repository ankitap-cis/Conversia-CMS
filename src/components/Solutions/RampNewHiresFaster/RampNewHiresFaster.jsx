import Link from "next/link";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./RampNewHiresFaster.module.css";

const gapCards = [
  ["user-plus", "Hiring is accelerating.", "Every new rep needs manager time you do not have, and ramp stretches out."],
  ["calendar-clock", "New hires meet customers soon.", "Their first conversations happen before they can explain the evidence with confidence."],
  ["flask-conical", "The product is clinically complex.", "Knowing a study is not the same as explaining why it matters to this customer."],
  ["hourglass", "Managers keep reteaching the basics.", "Coaching time goes to foundational knowledge instead of real opportunities."],
  ["messages-square", "Practice happens in front of customers.", "Without realistic rehearsal, the first hard objection is a live one."],
  ["eye-off", "You cannot see who is ready.", "Readiness gaps stay hidden until a deal or a customer exposes them."],
];

const journey = [
  ["4F2582", "1", "Build the foundation", "Build and update high-quality onboarding materials with less manual effort.", [["/enable/content-creator", "pen-line", "Content Creator", "Turn approved product, clinical, and messaging knowledge into onboarding presentations, talk tracks, FAQs, and assessments."]]],
  ["722886", "2", "Learn it", "Make foundational and complex knowledge easier to understand and apply.", [["/prepare/conversational-learning", "graduation-cap", "Conversational Learning", "Turn company knowledge into interactive, role-based learning new hires can revisit anytime."], ["/prepare/analyst", "file-search", "Analyst", "Turn complex clinical, economic, product, and market information into practical insights."]]],
  ["952C8A", "3", "Rehearse it", "Surface readiness gaps before they affect customers.", [["/practice/role-play-coaching", "messages-square", "Role Play & Coaching", "Rehearse realistic discovery, clinical, economic, and objection conversations, with feedback against company standards."]]],
  ["A73859", "4", "Plan with it", "Help new hires prepare independently for early customer meetings.", [["/prepare/pre-call-plan", "clipboard-list", "Pre-Call Plan", "Apply opportunity context, strategy, approved messaging, and proven practices to an upcoming customer interaction."], ["/prepare/field-intelligence", "radar", "Field Intelligence", "Research accounts and stakeholders with the same approach experienced reps use."]]],
  ["B64621", "5", "Apply it", "Support early-field execution while reducing routine dependence on managers.", [["/perform/private-chat-prompt-library", "message-circle", "Private Chat & Prompt Library", "Give new hires company-grounded answers for questions, messaging, and recurring tasks after onboarding."], ["/perform/customer-communications", "mail", "Customer Communications", "Help new hires write relevant, on-message follow-up after early customer meetings."]]],
];

const outcomes = [
  ["trending-up", "Ramp Faster", "Accelerate the path from learning to demonstrated readiness.", ["Reinforce product, clinical, messaging, and commercial knowledge", "Give people more opportunities to practice before customer interactions", "Identify knowledge and skill gaps earlier", "Build confidence before independent field execution"]],
  ["trophy", "Win More", "Improve the quality of early customer execution.", ["Better prepared first customer interactions", "More consistent application of approved messaging", "Stronger discovery and objection handling", "More confident customer follow-through"]],
  ["expand", "Scale Smarter", "Support more people without proportionally increasing coaching and training demands.", ["Reduce repeated foundational instruction from managers and specialists", "Make organizational expertise available on demand", "Reinforce a more consistent readiness standard", "Support onboarding across teams, regions, and channel partners"]],
];

function HeroSection() {
  return (
    <section className="hero cap-hero">
      <Container>
        <div>
          <div className="cap-lockup"><IconBadge><Icon name="trending-up" /></IconBadge><p className="cap-name">Ramp New Hires Faster</p></div>
          <h1>Move new hires from training completed to ready to perform.</h1>
          <p className="hero-lead">Conversia turns your company intelligence and performance standards into one connected path for learning, practice, preparation, and everyday support.</p>
          <p className="pull">Help people move from knowing the material to applying it confidently.</p>
          <div className="actions"><Link className="btn lg" href="/contact?intent=opportunity&source=ramp-new-hires-faster&section=hero">Explore AI Opportunities</Link><Link className="arrow" href="#rnh-journey">See how it works</Link></div>
        </div>
        <div className={styles.scale} role="img" aria-label="Readiness knowledge is captured into company intelligence and applied by new hires, managers, trainers, and channel partners.">
          <div><p>Where readiness knowledge lives today</p><ul><li><Icon name="book-open" />Product and clinical materials</li><li><Icon name="presentation" />Onboarding programs</li><li><Icon name="user-round-check" />Experienced managers</li><li><Icon name="award" />Top performers</li></ul></div>
          <Icon name="arrow-down" aria-hidden="true" />
          <div className={styles.companyIntelligence}><p><Icon name="layers" />Your company intelligence</p><ul><li>Strategy</li><li>Approved Content</li><li>Customer Insights</li><li>Expert Know-how</li><li>Proven Practices</li></ul></div>
          <Icon name="arrow-down" aria-hidden="true" />
          <div><p>Applied every day by</p><ul><li><Icon name="user-plus" />New hires</li><li><Icon name="users" />Managers</li><li><Icon name="school" />Trainers</li><li><Icon name="handshake" />Channel partners</li></ul></div>
        </div>
      </Container>
    </section>
  );
}

function GapSection() {
  return (
    <section className="surface-subtle">
      <Container>
        <SectionHeading eyebrow="The challenge" title="Training completion does not prove field readiness." description="Most organizations already have the knowledge new hires need. The harder question is whether people can apply it when the customer is in front of them." />
        <div className={styles.gap} role="img" aria-label="Readiness gap between onboarding coverage and the field skills new hires must demonstrate.">
          <div><p>What onboarding covers</p><ul><li>Product knowledge</li><li>Clinical evidence</li><li>Approved messaging</li><li>Playbooks</li></ul></div>
          <div><b>The readiness gap</b><span>Knowing a study is different from explaining why it matters to a customer.</span></div>
          <div><p>What field readiness requires</p><ul><li>Explain value</li><li>Engage different stakeholders</li><li>Handle tough questions</li><li>Prepare independently</li></ul><p className={styles.gapNote}>Knowing the material isn't enough. Reps must demonstrate they can apply it in real customer situations.</p></div>
        </div>
        <p className="strip-l mt-10">When it matters</p>
        <div className="grid-3">{gapCards.map(([icon, title, description]) => <div className="icard-v warm" key={title}><IconBadge tone="rust"><Icon name={icon} /></IconBadge><h3>{title}</h3><p>{description}</p></div>)}</div>
        <p className={styles.gapBridge}>These are the moments when putting company intelligence into the work pays off fastest. <Link className="arrow" href="#rnh-journey">See how it works</Link></p>
      </Container>
    </section>
  );
}

function ApproachSection() {
  return (
    <section>
      <Container>
        <SectionHeading eyebrow="From onboarding to performance" title="Turn onboarding into a readiness system." description="Conversia uses the same company intelligence throughout the new-hire journey." />
        <div className={styles.approach}><div><IconBadge><Icon name="filter" /></IconBadge><h3>Capture what works</h3><p>The product, clinical, and messaging knowledge new hires need, plus how experienced people handle real customer situations.</p></div><div><IconBadge tone="rust"><Icon name="layers" /></IconBadge><h3>Make it the standard</h3><p>Define what ready looks like: learning objectives, competencies, customer scenarios, coaching rubrics, and AI guidance.</p></div></div>
        <div className="after-action mt-8"><Link className="arrow" href="#rnh-journey">Then put it to work, below</Link></div>
      </Container>
    </section>
  );
}

function JourneySection() {
  return (
    <section className="surface-subtle" id="rnh-journey">
      <Container>
        <SectionHeading eyebrow="Put it to work" title="Connect learning, practice, and real work." description="The same company intelligence supports new hires from the first module to the first independent customer meeting." />
        <ol className={styles.journey}>{journey.map(([color, number, title, value, capabilities]) => <li key={title} style={{ "--stage-color": `#${color}` }}><header><span>{number}</span><div><h3>{title}</h3><p>{value}</p></div></header><div>{capabilities.map(([href, icon, name, description]) => <Link href={href} key={name}><Icon name={icon} /><b>{name}</b><span>{description}</span></Link>)}</div></li>)}</ol>
        <div className={styles.foundation}><p><Icon name="layers" />Powered by your company intelligence</p><ul><li>Strategy</li><li>Approved Content</li><li>Customer Insights</li><li>Expert Know-how</li><li>Proven Practices</li></ul></div>
        <div className="after-action mt-6"><Link className="arrow" href="/platform">Explore the Platform</Link></div>
      </Container>
    </section>
  );
}

function OutcomesSection() {
  return (
    <section>
      <Container>
        <SectionHeading eyebrow="The business value" title="Ramp faster without lowering the standard." description="The goal is not simply faster onboarding. It is confident, capable people, through a process that scales for managers and enablement teams." />
        <div className="pillars">{outcomes.map(([icon, title, description, points]) => <div className="pillar" key={title}><IconBadge><Icon name={icon} /></IconBadge><h3>{title}</h3><p className="def">{description}</p><ul className="checks">{points.map((point) => <li key={point}>{point}</li>)}</ul></div>)}</div>
      </Container>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="surface-brand cta"><Container><h2>Move people from onboarding to confident execution.</h2><p>Bring us one onboarding priority. We will show where your company intelligence could shorten the path to demonstrated readiness.</p><Link className="btn lg" href="/contact?intent=opportunity&source=ramp-new-hires-faster&section=closing">Explore AI Opportunities</Link></Container></section>
  );
}

export default function RampNewHiresFaster() {
  return <div className={styles.scope}><HeroSection /><GapSection /><ApproachSection /><JourneySection /><OutcomesSection /><ClosingSection /></div>;
}
