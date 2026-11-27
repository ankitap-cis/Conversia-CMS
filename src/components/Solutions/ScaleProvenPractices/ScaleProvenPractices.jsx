import Link from "next/link";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./ScaleProvenPractices.module.css";

const gapCards = [
  ["building-2", "The organization is growing fast.", "Informal coaching cannot keep up, and new people learn whatever habits are nearest."],
  ["chart-column", "A few people consistently outperform.", "What makes them effective stays in their heads, and it leaves when they do."],
  ["hourglass", "Your experts have become bottlenecks.", "The same leaders answer the same questions, and everything else waits."],
  ["refresh-cw", "Strategy is changing.", "New products, evidence, or messaging must reach every conversation, not just the next meeting."],
  ["shuffle", "Every region runs its own playbook.", "Preparation, discovery, and follow-through vary so much that results become hard to predict."],
  ["network", "You are adding channels or partners.", "Distributors, acquired teams, and new channels must work from practices they never learned firsthand."],
];

const journey = [
  ["4F2582", "1", "Learn it", "Build a shared understanding of what strong execution requires.", [
    ["/prepare/conversational-learning", "graduation-cap", "Conversational Learning", "Turn approved knowledge, messaging, and commercial practices into interactive learning teams can revisit."],
  ]],
  ["722886", "2", "Practice it", "Apply the standard and find gaps before the customer interaction.", [
    ["/practice/role-play-coaching", "messages-square", "Role Play & Coaching", "Turn scenarios, competencies, and performance standards into realistic practice with immediate feedback."],
  ]],
  ["952C8A", "3", "Plan with it", "Make strong preparation easy to repeat without removing situational judgment.", [
    ["/prepare/pre-call-plan", "clipboard-list", "Pre-Call Plan", "Apply proven preparation practices to a specific customer and opportunity."],
    ["/prepare/field-intelligence", "radar", "Field Intelligence", "Bring a consistent approach to account, stakeholder, and external research."],
    ["/prepare/analyst", "file-search", "Analyst", "Interpret complex clinical, economic, market, and customer information through company context."],
  ]],
  ["A73859", "4", "Apply it", "Make proven guidance available while the work is being done, not only in training.", [
    ["/perform/private-chat-prompt-library", "message-circle", "Private Chat & Prompt Library", "Make company knowledge and reusable commercial workflows easy to access during everyday work."],
    ["/perform/customer-communications", "mail", "Customer Communications", "Apply customer context, approved messaging, and company practices to outreach and follow-through."],
  ]],
  ["B64621", "5", "Reinforce it", "Reinforce shared practices with company-aligned materials, without recreating them each time.", [
    ["/enable/content-creator", "pen-line", "Content Creator", "Turn company knowledge into talk tracks, FAQs, presentations, training, and other reusable resources."],
  ]],
];

const outcomes = [
  ["expand", "Scale Smarter", "Extend organizational expertise without proportionally increasing management burden.", ["Make expert knowledge available beyond a small group of people", "Reduce repetitive dependence on managers and specialists", "Reinforce priority workflows across teams, regions, and partners", "Improve practices over time using recurring questions and feedback"]],
  ["trophy", "Win More", "Strengthen the execution behind customer engagement.", ["More consistent preparation and discovery", "Clearer application of approved messaging", "Stronger objection handling and opportunity execution", "Better customer follow-through"]],
  ["trending-up", "Ramp Faster", "Make practical expertise easier to transfer and reinforce.", ["Help newer team members learn how strong performers approach the work", "Create more opportunities for realistic practice", "Identify knowledge, messaging, and skill gaps earlier", "Reinforce new strategies and practices faster"]],
];

function HeroSection() {
  return (
    <section className="hero cap-hero">
      <Container>
        <div>
          <div className="cap-lockup"><IconBadge><Icon name="repeat" /></IconBadge><p className="cap-name">Scale Proven Practices</p></div>
          <h1>Make what your best people do easier for everyone to apply.</h1>
          <p className="hero-lead">Conversia helps uncover and document what your top performers and managers do best, then embeds those proven practices into the workflows teams use every day.</p>
          <p className="pull">Turn what works into how your organization works.</p>
          <div className="actions">
            <Link className="btn lg" href="/contact?intent=opportunity&source=scale-proven-practices&section=hero">Explore AI Opportunities</Link>
            <Link className="arrow" href="#spp-journey">See how it works</Link>
          </div>
        </div>
        <div className={styles.scale} role="img" aria-label="Expertise from top performers, managers, playbooks, training, and customer conversations is captured into company intelligence and applied every day by reps, managers, regions, and partners.">
          <div><p>Where expertise lives today</p><ul><li><Icon name="award" />Top performers</li><li><Icon name="user-round-check" />Experienced managers</li><li><Icon name="book-open" />Playbooks and training</li><li><Icon name="messages-square" />Customer conversations</li></ul></div>
          <Icon name="arrow-down" aria-hidden="true" />
          <div className={styles.companyIntelligence}><p><Icon name="layers" />Your company intelligence</p><ul><li>Strategy</li><li>Approved Content</li><li>Customer Insights</li><li>Expert Know-how</li><li>Proven Practices</li></ul></div>
          <Icon name="arrow-down" aria-hidden="true" />
          <div><p>Applied every day by</p><ul><li><Icon name="user-round" />Reps</li><li><Icon name="users" />Managers</li><li><Icon name="map" />Regions</li><li><Icon name="handshake" />Partners</li></ul></div>
        </div>
      </Container>
    </section>
  );
}

function GapSection() {
  return (
    <section className="surface-subtle">
      <Container>
        <SectionHeading eyebrow="What makes this hard" title="What works is often difficult to scale." description="The problem is usually not a lack of knowledge. Critical know-how may live with a few experienced people. Managers coach differently, and teams develop their own preparation habits, messages, and questions." />
        <div className={styles.gap} role="img" aria-label="What the organization knows versus what people consistently do; a playbook does not automatically become everyday behavior.">
          <div><p>What the organization knows</p><ul><li>Playbooks</li><li>Training</li><li>Expert know-how</li><li>Customer learning</li></ul><p className={styles.gapNote}>Much of the judgment behind strong execution isn't documented or easily shared.</p></div>
          <div><b>The execution gap</b><span>A playbook does not automatically become everyday behavior.</span></div>
          <div><p>What people consistently do</p><ul><li>Reps</li><li>Managers</li><li>Regions</li><li>Partners</li></ul><p className={styles.gapNote}>Execution depends too heavily on individual experience and access to experts.</p></div>
        </div>
        <p className="strip-l mt-10">When it matters</p>
        <div className="grid-3">
          {gapCards.map(([icon, title, description]) => (
            <div className="icard-v warm" key={title}><IconBadge tone="rust"><Icon name={icon} /></IconBadge><h3>{title}</h3><p>{description}</p></div>
          ))}
        </div>
        <p className="mt-8 text-sm font-bold text-brand-purple">These are the moments when putting company intelligence into the work pays off fastest. <Link className="arrow ml-1" href="#spp-journey">See how it works</Link></p>
      </Container>
    </section>
  );
}

function ApproachSection() {
  return (
    <section>
      <Container>
        <SectionHeading eyebrow="From expertise to everyday execution" title="Turn proven practices into a system people can actually use." description="Conversia helps make organizational expertise operational." />
        <div className={styles.approach}>
          <div><IconBadge><Icon name="filter" /></IconBadge><h3>Capture what works</h3><p>How your best people prepare, ask questions, position value, and follow through, including what was never written down.</p></div>
          <div><IconBadge tone="rust"><Icon name="layers" /></IconBadge><h3>Make it the standard</h3><p>Turn it into playbooks, competencies, coaching standards, and AI guidance everyone can apply.</p></div>
        </div>
        <div className="after-action mt-8"><Link className="arrow" href="#spp-journey">Then put it to work, below</Link></div>
      </Container>
    </section>
  );
}

function JourneySection() {
  return (
    <section className="surface-subtle" id="spp-journey">
      <Container>
        <SectionHeading eyebrow="Put it to work" title="Reinforce what good looks like wherever the work happens." description="The same company intelligence supports people from learning the standard to applying it with a real customer." />
        <ol className={styles.journey}>
          {journey.map(([color, number, title, value, capabilities]) => (
            <li key={title} style={{ "--stage-color": `#${color}` }}>
              <header><span>{number}</span><div><h3>{title}</h3><p>{value}</p></div></header>
              <div>
                {capabilities.map(([href, icon, name, description]) => (
                  <Link href={href} key={name}><Icon name={icon} /><b>{name}</b><span>{description}</span></Link>
                ))}
              </div>
            </li>
          ))}
        </ol>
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
        <SectionHeading eyebrow="The business value" title="Make stronger execution easier to repeat." description="When proven practices become easier to access, apply, and reinforce, organizations can pursue three broader outcomes." />
        <div className="pillars">
          {outcomes.map(([icon, title, description, points]) => (
            <div className="pillar" key={title}><IconBadge><Icon name={icon} /></IconBadge><h3>{title}</h3><p className="def">{description}</p><ul className="checks">{points.map((point) => <li key={point}>{point}</li>)}</ul></div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="surface-brand cta">
      <Container>
        <h2>Capture what great looks like. Make it easier to repeat.</h2>
        <p>Bring us one priority. We will show where your organization's expertise and proven practices could become everyday commercial execution.</p>
        <Link className="btn lg" href="/contact?intent=opportunity&source=scale-proven-practices&section=closing">Explore AI Opportunities</Link>
      </Container>
    </section>
  );
}

export default function ScaleProvenPractices() {
  return (
    <div className={styles.scope}>
      <HeroSection />
      <GapSection />
      <ApproachSection />
      <JourneySection />
      <OutcomesSection />
      <ClosingSection />
    </div>
  );
}
