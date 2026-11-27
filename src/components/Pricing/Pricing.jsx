import Link from "next/link";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./Pricing.module.css";

const capabilities = [
  ["clipboard-list", "Pre-Call Plan", "Turn customer and opportunity context into a focused plan for what matters, what to ask, what to say, and what should happen next.", "/prepare/pre-call-plan"],
  ["graduation-cap", "Conversational Learning", "Build and reinforce product, clinical, messaging, and commercial knowledge.", "/prepare/conversational-learning"],
  ["radar", "Field Intelligence", "Research accounts, stakeholders, and external signals around the commercial objective.", "/prepare/field-intelligence"],
  ["file-search", "Analyst", "Turn complex clinical, economic, product, market, and customer information into practical insight.", "/prepare/analyst"],
  ["message-circle", "Private Chat & Prompt Library", "Give teams fast access to company knowledge and reusable commercial workflows.", "/perform/private-chat-prompt-library"],
  ["mail", "Customer Communications", "Create relevant outreach and follow-through grounded in customer and company context.", "/perform/customer-communications"],
  ["pen-line", "Content Creator", "Help authorized marketing, training, and enablement teams turn company intelligence into strong working drafts.", "/enable/content-creator"],
];

const outcomes = [
  ["trophy", "Win More", "Help teams prepare more strategically and execute more effectively in important customer interactions.", ["Sharpen meeting preparation and discovery", "Strengthen messaging and objection handling", "Improve customer relevance and follow-through", "Bring proven commercial practices into more interactions"]],
  ["trending-up", "Ramp Faster", "Help people build the knowledge, confidence, and demonstrated readiness required to perform.", ["Reinforce product, clinical, and commercial knowledge", "Practice difficult customer situations before they happen", "Identify skill and messaging gaps earlier", "Apply feedback and improve through repetition"]],
  ["expand", "Scale Smarter", "Make organizational knowledge, guidance, and proven practices available across more people and workflows.", ["Extend expertise beyond a small group of experienced people", "Reduce repetitive research, preparation, and manual work", "Apply shared commercial standards more consistently", "Increase capacity without proportionally increasing support demands"]],
];

const planGroups = [
  ["Prepare", [["Pre-Call Plan", "/prepare/pre-call-plan"], ["Conversational Learning", "/prepare/conversational-learning"], ["Field Intelligence", "/prepare/field-intelligence"], ["Analyst", "/prepare/analyst"]]],
  ["Practice", [["Role Play & Coaching", "/practice/role-play-coaching"]]],
  ["Perform", [["Private Chat & Prompt Library", "/perform/private-chat-prompt-library"], ["Customer Communications", "/perform/customer-communications"]]],
  ["Enable", [["Content Creator", "/enable/content-creator"]]],
];

function PlanCard({ standard = false }) {
  return (
    <article className={`${styles.plan} ${standard ? styles.standard : ""}`} aria-labelledby={standard ? "plan-standard" : "plan-basic"}>
      <div className={styles.planHeader}>
        <span className={styles.badge}>{standard ? "Full platform" : "Focused start"}</span>
        <h3 id={standard ? "plan-standard" : "plan-basic"}>{standard ? "Standard" : "Basic"}</h3>
        <p className={styles.audience}>{standard ? "The full Conversia commercial AI platform." : "Focused practice and coaching for important customer conversations."}</p>
        <p>{standard ? "Extend company intelligence across learning, preparation, practice, everyday commercial work, and enablement." : "A strong starting point for teams that want people to rehearse critical interactions and build confidence before they count."}</p>
      </div>
      <div className={styles.planBody}>
        <p className={styles.includes}>{standard ? "Includes everything in Basic, plus:" : "Includes:"}</p>
        {standard ? (
          <ul className={styles.capabilities}>
            {capabilities.map(([icon, name, description, href]) => <li key={name}><IconBadge><Icon name={icon} /></IconBadge><div><Link href={href}>{name}</Link><p>{description}</p></div></li>)}
          </ul>
        ) : (
          <ul className={styles.capabilities}>
            <li><IconBadge><Icon name="messages-square" /></IconBadge><div>
              <Link href="/practice/role-play-coaching">Role Play &amp; Coaching</Link>
              <p>Practice realistic customer conversations and receive feedback against company-defined competencies and standards.</p>
              <p className={styles.insideLabel}>What&apos;s inside</p>
              <ul className={styles.insideList}>
                <li>Company-defined practice around priority competencies, messages, and launches</li>
                <li>Situation-specific practice for an upcoming customer meeting</li>
                <li>Practice by text, dictation, audio, or video</li>
                <li>Immediate feedback against company-defined competencies and standards</li>
                <li>A leader view of recurring gaps across people and scenarios</li>
              </ul>
            </div></li>
          </ul>
        )}
      </div>
      <div className={styles.planFooter}><ButtonLink href={`/contact?intent=pricing&source=pricing&section=plans&plan=${standard ? "standard" : "basic"}`}>Request Pricing</ButtonLink></div>
    </article>
  );
}

function PlansSection() {
  return (
    <section id="plans" className="surface-subtle">
      <Container>
        <SectionHeading centered eyebrow="Two ways to get started" title="Start focused. Or bring Conversia across the commercial workflow." />
        <div className={styles.plans}><PlanCard /><PlanCard standard /></div>
        <div className={styles.foundation}>
          <p><Icon name="layers" />Both plans powered by your company intelligence</p>
          <ul><li>Strategy</li><li>Approved Content</li><li>Customer Insights</li><li>Expert Know-how</li><li>Proven Practices</li></ul>
        </div>
        <div className={styles.fit}>
          <p><Icon name="target" /><span><b>Choose Basic</b> when the priority is conversation practice and coaching.</span></p>
          <p><Icon name="layers" /><span><b>Choose Standard</b> when you want company intelligence applied across the broader commercial workflow.</span></p>
        </div>
        <h3 className={styles.includedTitle}>Included in both plans</h3>
        <div className={styles.included}>
          <ul className="checks">
            <li><span><b>Company intelligence foundation</b><br />Ground workflows in relevant company knowledge, approved content, messaging, and proven practices.</span></li>
            <li><span><b>Web and mobile access</b><br />A guided experience designed for practical everyday use.</span></li>
          </ul>
          <div>
            <p className={styles.managedTitle}>Managed environment</p>
            <ul className={styles.trustList}>
              <li><Icon name="cloud" />AWS-hosted</li><li><Icon name="key-round" />Controlled access</li><li><Icon name="boxes" />Customer data isolated by organization</li><li><Icon name="lock" />Encryption protections</li><li><Icon name="shield-check" />Customer content is not used to train public models</li>
            </ul>
          </div>
        </div>
        <p className={styles.servicesNote}>Implementation, company intelligence setup, and enablement are delivered through Platform Services, scoped and priced separately. <Link className="arrow" href="/services#platform-services">Explore Platform Services</Link></p>
        <h3 className={styles.comparisonTitle} id="compare-plans">Compare plans</h3>
        <div className={styles.tableWrap}>
          <table className={styles.matrix} aria-labelledby="compare-plans">
            <thead><tr><th scope="col">Capability</th><th scope="col">Basic</th><th scope="col">Standard</th></tr></thead>
            {planGroups.map(([group, features]) => <tbody key={group}>
              <tr className={styles.group}><th scope="rowgroup" colSpan="3">{group}</th></tr>
              {features.map(([name, href]) => <tr key={name}><th scope="row"><Link href={href}>{name}</Link></th><td data-label="Basic">{group === "Practice" ? <><Icon name="check" /><span className={styles.srOnly}>Included</span></> : <><span aria-hidden="true">–</span><span className={styles.srOnly}>Not included</span></>}</td><td data-label="Standard"><Icon name="check" /><span className={styles.srOnly}>Included</span></td></tr>)}
            </tbody>)}
            <tbody><tr className={styles.group}><th scope="rowgroup" colSpan="3">Foundation</th></tr>
              {["Company intelligence foundation", "Web and mobile access"].map((name) => <tr key={name}><th scope="row">{name}</th><td data-label="Basic"><Icon name="check" /><span className={styles.srOnly}>Included</span></td><td data-label="Standard"><Icon name="check" /><span className={styles.srOnly}>Included</span></td></tr>)}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}

export default function Pricing() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Container>
          <p className="eyebrow">Platform pricing</p>
          <h1>Choose the level of Conversia that fits your commercial priorities.</h1>
          <p className="lead">Start with focused conversation practice, or extend company intelligence across the broader commercial workflow.</p>
          <ButtonLink size="large" href="/contact?intent=pricing&source=pricing&section=hero">Request Pricing</ButtonLink>
        </Container>
      </section>
      <PlansSection />
      <section className={styles.outcomes}>
        <Container>
          <SectionHeading centered eyebrow="Business value" title="Better execution where it counts." description="Conversia strengthens the commercial execution that drives performance, readiness, and capacity." />
          <div className="grid-3">{outcomes.map(([icon, title, description, points]) => <article className={styles.outcome} key={title}><IconBadge><Icon name={icon} /></IconBadge><h3>{title}</h3><p>{description}</p><ul className="checks">{points.map((point) => <li key={point}>{point}</li>)}</ul></article>)}</div>
        </Container>
      </section>
      <section className={`surface-brand cta ${styles.closing}`}>
        <Container>
          <p className="eyebrow">Find the right starting point</p>
          <h2>Choose the plan that fits what your team needs to accomplish now.</h2>
          <p>Tell us about your team, priorities, and the workflows you want to improve.</p>
          <ButtonLink size="large" variant="inverse" href="/contact?intent=pricing&source=pricing&section=closing">Request Pricing</ButtonLink>
        </Container>
      </section>
    </main>
  );
}
