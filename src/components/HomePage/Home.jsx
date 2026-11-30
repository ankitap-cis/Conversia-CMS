'use client';

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./Home.module.css";
import { homePageQuery } from "../../../sanity/queries/homePage";
import { sanityClient } from "../../../sanity/client";
import HeroSection from "./HeroSection";
import WorkFlowSection from "./WorkFlowSection";
import PrioritiesSection from "./PrioritiesSection";
import HowItWorksSection from "./HowItWorks";


const proof = [
  ["Win More", "I am making progress in my deals and getting meetings because I am better prepared.", "Thomas Daniels", "Account Executive, Seno Medical"],
  ["Ramp Faster", "I need them to be at that level faster and better. And I do think this is the way to get there.", "Alex Hamlow", "Chief Revenue Officer, Seno Medical"],
  ["Scale Smarter", "I'm trying to get the whole team on that same trajectory. This is helping.", "Alex Hamlow", "Chief Revenue Officer, Seno Medical"],
];

const fieldProof = [
  ["Pre-Call Plan", "Amazingly helpful. I print it before I go in on my calls.", "Thomas Daniels", "Account Executive, Seno Medical"],
  ["Private Chat", "It's incredible how it draws from our wealth of knowledge.", "Field team member", "MedTech company"],
  ["Role Play & Coaching", "It really does force you to analyze what you're saying... ‘You said this, did you consider saying that?’", "Field team member", "MedTech company"],
];

const tabs = [
  {
    id: "prepare", label: "Prepare", title: "Know what matters before the interaction.", items: [
      ["clipboard-list", "Pre-Call Plan", "Turn customer and opportunity context into a focused plan for the next interaction.", "/prepare/pre-call-plan", "Meeting objective", "Identify what’s blocking the decision.", "Key insight", "Clinical stakeholders are supportive, but purchasing needs stronger economic justification."],
      ["graduation-cap", "Conversational Learning", "Build and reinforce critical product, clinical, messaging, and commercial knowledge.", "/prepare/conversational-learning", "The moment", "The team needs to understand and use a newly released clinical paper.", "AI Coach", "The study population matters when explaining results."],
      ["radar", "Field Intelligence", "Surface relevant account, stakeholder, and market signals.", "/prepare/field-intelligence", "What we found", "The imaging director spoke publicly about reducing diagnostic delays.", "Recommended approach", "Lead with workflow challenges before product capabilities."],
      ["file-search", "Analyst", "Turn complex clinical, economic, product, and customer information into practical insight.", "/prepare/analyst", "Key insight", "The largest projected benefit comes from added patient capacity.", "Customer-ready narrative", "The model suggests an opportunity to serve more patients with existing resources."],
    ]
  },
  { id: "practice", label: "Practice", title: "Build confidence before it counts.", items: [["messages-square", "Role Play & Coaching", "Rehearse realistic customer situations and receive immediate feedback against company-defined standards.", "/practice/role-play-coaching", "The moment", "I’m meeting a physician who doubts our clinical evidence.", "Try this", "Acknowledge the concern, clarify population differences, and reference approved evidence."]] },
  {
    id: "perform", label: "Perform", title: "Put company intelligence to work.", items: [
      ["message-circle", "Private Chat & Prompt Library", "Access company-grounded answers and repeat proven commercial workflows.", "/perform/private-chat-prompt-library", "The moment", "My clinical champion is enthusiastic, but leadership isn’t moving.", "Potential gap", "Strong clinical support, but no confirmed economic sponsor."],
      ["mail", "Customer Communications", "Turn customer, opportunity, and company context into relevant outreach and follow-through.", "/perform/customer-communications", "The moment", "My champion has gone quiet after a promising evaluation.", "Next move", "Reconnect around implementation questions and invite the operations lead."],
    ]
  },
  { id: "enable", label: "Enable", title: "Equip the field with approved content.", items: [["pen-line", "Content Creator", "Turn approved company intelligence into presentations, talk tracks, FAQs, training, and other commercial content.", "/enable/content-creator", "The moment", "My reps need a presentation tailored to hospital executives.", "Working draft", "The challenge, the opportunity, and the business case."]] },
];

function PlatformSection() {

  const [active, setActive] = useState("prepare");
  const [selected, setSelected] = useState(0);
  const panel = tabs.find((item) => item.id === active) ?? tabs[0];
  const item = panel.items[selected] ?? panel.items[0];

  const changeTab = (tab) => {
    setActive(tab.id);
    setSelected(0);
  };

  const handleTabKeyDown = (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    const currentIndex = tabs.findIndex((tab) => tab.id === active);
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;

    changeTab(tabs[nextIndex]);
  };

  return (
    <section>
      <Container wide>
        <SectionHeading
          eyebrow="The platform"
          title="Practical AI for every stage of commercial work."
          description={<>Conversia turns your strategy, knowledge, and expert know-how into company-specific AI-powered workflows that help healthcare commercial teams <strong>prepare, practice, and perform.</strong></>}
        />

        <div className={styles.tabs} role="tablist" aria-label="Platform categories" onKeyDown={handleTabKeyDown}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`home-${tab.id}-tab`}
              aria-controls="home-platform-panel"
              aria-selected={active === tab.id}
              tabIndex={active === tab.id ? 0 : -1}
              className={active === tab.id ? styles.tabActive : styles.tab}
              onClick={() => changeTab(tab)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          className={styles.platformPanel}
          id="home-platform-panel"
          role="tabpanel"
          aria-labelledby={`home-${active}-tab`}
        >
          <div>
            <h3>{panel.title}</h3>
            <p className={styles.vhint}>Select a capability to see an example.</p>
            <div className={styles.capabilityList}>
              {panel.items.map((cap, index) => (
                <button
                  type="button"
                  key={cap[1]}
                  aria-pressed={selected === index}
                  onClick={() => setSelected(index)}
                  className={selected === index ? styles.capabilityActive : styles.capability}
                >
                  <Icon name={cap[0]} />
                  <span><b>{cap[1]}</b><small>{cap[2]}</small></span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.preview}>
            <div className={styles.previewInput}>
              <span><Icon name="user-round" /></span>
              <div><small>The moment</small><p>{item[4] === "The moment" ? item[5] : item[4]}</p></div>
            </div>
            <div className={styles.previewContext}><Icon name="layers" /><b>Draws on</b> CRM · company intelligence · approved guidance</div>
            <div className={styles.previewOutput}>
              <b><Icon name={item[0]} />{item[1]}</b>
              <dl>
                <div><dt>{item[4]}</dt><dd>{item[5]}</dd></div>
                <div><dt>{item[6]}</dt><dd>{item[7]}</dd></div>
              </dl>
              <Link className={styles.previewLink} href={item[3]}>Explore {item[1]} <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>

        <div className={styles.foundation}>
          <p><Icon name="layers" />Powered by your Company Intelligence</p>
          <ul><li>Strategy</li><li>Approved Content</li><li>Customer Insights</li><li>Expert Know-how</li><li>Proven Practices</li></ul>
        </div>
        <div className="text-center mt-6"><Link className="arrow" href="/platform">Explore the Platform</Link></div>
      </Container>
    </section>
  );
}

function CustomerProof() {
  return <section className="surface-tint"><Container><SectionHeading eyebrow="Customer story" title="How Seno Medical is turning leadership expertise into repeatable field action." description="Seno already had the clinical evidence, commercial strategy, and leadership expertise. Conversia is helping turn that expertise into repeatable preparation, practice, coaching, communication, and decision-making workflows that can reach every seller and every opportunity." /><p className="pull">The shift is from “We have a strong playbook” to “The playbook shows up in the work.”</p><div className="grid-3 mt-10">{proof.map(([theme, quote, name, title]) => <figure className={styles.quoteCard} key={name}><span>{theme}</span><blockquote>“{quote}”</blockquote><figcaption><b>{name}</b>{title}</figcaption></figure>)}</div><div className="text-center mt-8"><Link className="arrow" href="/customers/seno-medical">Read the Seno Medical story</Link></div><div className={styles.moreProof}><h3>What field teams say about everyday use</h3><div className="grid-3">{fieldProof.map(([theme, quote, name, title]) => <figure className={styles.quoteCard} key={theme}><span>{theme}</span><blockquote>“{quote}”</blockquote><figcaption><b>{name}</b>{title}</figcaption></figure>)}</div></div></Container></section>;
}

function Why() {
  const cards = [
    ["stethoscope", "Built for healthcare commercial work", "Designed around evidence, claims, clinical and economic stakeholders, and value analysis. Not generic sales tasks.", null],
    ["layers", "Built on your company intelligence", "Approved content, playbooks, customer insights, and expert know-how are captured once and applied in every workflow. No one rebuilds context in a prompt.", ["/platform/company-intelligence-system", "How Conversia complements general-purpose AI"]],
    ["handshake", "Built with your teams, not just delivered to them", "We train your people, find new use cases, and refine the ones already working, so value keeps growing after launch.", ["/services", "How we partner"]],
  ];

  return (
    <section>
      <Container>
        <SectionHeading
          eyebrow="Why Conversia"
          title="Generic AI raises the baseline. Company intelligence creates advantage."
          description="Most AI tools give every user the same starting point. Conversia starts from what makes your organization different, and works alongside your teams to keep that advantage growing."
        />
        <div className="grid-3 mt-10">
          {cards.map(([icon, title, description, link]) => (
            <div className={styles.whyCard} key={title}>
              <IconBadge><Icon name={icon} /></IconBadge>
              <h3>{title}</h3>
              <p>{description}</p>
              {link ? <Link className="arrow" href={link[0]}>{link[1]}</Link> : null}
            </div>
          ))}
        </div>

        <div className={styles.trust}>
          <p>Designed for trusted everyday use</p>
          <ul>{[
            ["cloud", "AWS-hosted"],
            ["key-round", "Controlled access"],
            ["boxes", "Customer data isolated by organization"],
            ["lock", "Encryption protections"],
            ["shield-check", "Customer content is not used to train public models"],
          ].map(([icon, label]) => (
            <li key={label}><IconBadge tone="neutral"><Icon name={icon} /></IconBadge>{label}</li>
          ))}</ul>
        </div>

        <div className={styles.founder}>
          <div className={styles.founderInitials}>JM</div>
          <div>
            <p><b>Jose Molina</b> <span>Founder and CEO</span> <a className={styles.linkedIn} href="https://www.linkedin.com/in/josegmolina/" target="_blank" rel="noopener noreferrer" aria-label="Jose Molina on LinkedIn">LinkedIn</a></p>
            <small>20+ years leading healthcare technology commercialization, with 15+ product launches.</small>
            <small>Johnson &amp; Johnson / Abiomed · Medtronic · Fresenius Medical Care / NxStage · GE Healthcare</small>
          </div>
          <Link className="arrow" href="/about">About Conversia</Link>
        </div>
      </Container>
    </section>
  );
}

function Services() {
  const cards = [
    ["settings-2", "Platform Services", "Implement Conversia around priority commercial workflows, then continuously improve adoption, performance, and value.", "/services#platform-services", "Explore Platform Services"],
    ["workflow", "AI Enablement Partner Services", "Design and implement AI-enabled workflows using the technologies that best fit your organization.", "/services#ai-enablement-partner", "Explore AI Enablement Partner Services"],
    ["briefcase", "Commercialization Support", "Complete high-priority commercial projects faster by combining AI-enabled execution with experienced commercial judgment.", "/services#commercialization-support", "Explore Commercialization Support"],
  ];

  return (
    <section className="surface-subtle">
      <Container>
        <SectionHeading
          centered
          title="Technology where it fits. Hands-on partnership where it matters."
          description="Conversia combines practical AI technology with healthcare commercial expertise, workflow design, implementation, and adoption support. Customers can engage in three complementary ways."
        />
        <div className="grid-3 mt-10">
          {cards.map(([icon, title, description, href, label]) => (
            <div className={styles.serviceCard} key={title}>
              <IconBadge><Icon name={icon} /></IconBadge>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link className="arrow" href={href}>{label}</Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );

}

const sectionComponents = {
  heroSection: HeroSection,
  workflowSection: WorkFlowSection,
  prioritiesSection: PrioritiesSection,
  howItWorksSection: HowItWorksSection,
}

// export default function Home({ data: homeData }) {

//   return (
//     <main className={styles.scope}>
//       <HeroSection data={homeData} />
//       <WorkFlowSection />
//       <Priorities />
//       <HowItWorks />
//       <PlatformSection />
//       <CustomerProof />
//       <Why />
//       <Services />
//       <section className="surface-brand cta">
//         <Container>
//           <h2>Make sure the playbook shows up in the work.</h2>
//           <p>See how Conversia turns your strategy, knowledge, and expert know-how into everyday commercial execution.</p>
//           <Link className="btn lg" href="/contact?intent=demo&source=home&section=closing">Request a Demo</Link>
//         </Container>
//       </section>
//     </main>
//   )
// }

export default function Home({ data }) {
  console.log("🚀 ~ Home ~ data:", data)
  if (!data?.sections?.length) return null

  return (
    <>
      {data?.sections?.map((section) => {
        const Component = sectionComponents[section._type]
        console.log("🚀 ~ Home ~ Component:", Component)

        if (!Component) {
          console.warn(`No component for section type: ${section._type}`)
          return null
        }

        // Every section receives the same prop, so components stay consistent
        return <Component key={section._key} data={section} />
      })}
    </>
  )
}
