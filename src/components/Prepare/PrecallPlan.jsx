import Link from "next/link";
import styles from "./PrecallPlan.module.css";
import {
  Activity,
  Building2,
  Camera,
  CircleAlert,
  CircleHelp,
  ClipboardList,
  Compass,
  Files,
  Image as ImageIcon,
  Keyboard,
  Layers,
  Mail,
  MessagesSquare,
  Mic,
  Monitor,
  Radar,
  Search,
  ShieldAlert,
  Smartphone,
  Target,
  Timer,
  TrendingUp,
  Upload,
  Users,
} from "lucide-react";

// Shared props for every icon on the page.
const iconProps = {
  size: 20,
  strokeWidth: 1.8,
  "aria-hidden": "true",
  focusable: "false",
};

/* -------------------------------------------------------------------------- */
/*  Static content (module scope: created once, not on every render)          */
/* -------------------------------------------------------------------------- */

const DEMO_HREF = (section) =>
  `/contact?intent=demo&source=pre-call-plan&section=${section}`;

const reportMeta = ["Regional health system", "Breast imaging", "Evaluation"];

const reportSections = [
  {
    title: "Open-ended questions",
    ordered: false,
    items: [
      "How does the team handle follow-up imaging today?",
      "What would the department chair need to see before an evaluation?",
      "Who else weighs in on workflow changes?",
    ],
  },
  {
    title: "Top 3 messages",
    ordered: true,
    items: [
      "Fits the imaging team's existing workflow.",
      "Evidence summary most relevant to this department.",
      "A structured evaluation with clear success criteria.",
    ],
  },
  {
    title: "Potential action items",
    ordered: false,
    items: [
      "Confirm evaluation criteria with the chair.",
      "Share the approved evidence summary.",
      "Book a follow-up with the imaging manager.",
    ],
  },
];

const groundedIn = ["Approved messaging", "Evidence summary", "Discovery playbook"];

const whyCards = [
  {
    icon: Files,
    title: "Context is scattered",
    description:
      "Account notes, emails, and approved materials live in different places.",
  },
  {
    icon: Timer,
    title: "Time is short",
    description:
      "Preparation competes with travel, admin, and back-to-back meetings.",
  },
  {
    icon: CircleHelp,
    title: "Generic prep misses what matters",
    description:
      "A plan that ignores your messaging and evidence adds little confidence.",
  },
];

const knownInputs = [
  {
    icon: Target,
    title: "Meeting objective",
    description: "What do you want to accomplish?",
  },
  {
    icon: Users,
    title: "Customer context",
    description:
      "What do you know about the customer, stakeholders, motivations, and opportunity stage?",
  },
  {
    icon: CircleAlert,
    title: "Areas of concern",
    description:
      "What clinical, workflow, economic, competitive, or other issues may matter?",
  },
];

const companyIntelligence = [
  { label: "Strategy" },
  { label: "Approved Content", emphasized: true },
  { label: "Customer Insights", emphasized: true },
  { label: "Expert Know-how" },
  { label: "Proven Practices" },
];

const inputMethods = [
  { icon: Keyboard, label: "Type" },
  { icon: Mic, label: "Dictate" },
  { icon: Upload, label: "Upload files" },
  { icon: Camera, label: "Photos" },
  { icon: ImageIcon, label: "Screenshots" },
];

const platforms = [
  { icon: Monitor, label: "Web" },
  { icon: Smartphone, label: "Mobile" },
];

const briefItems = [
  {
    title: "Objective, customer, and pain",
    description:
      "Start with a concise recap of what the meeting needs to accomplish and what matters to the customer.",
  },
  {
    title: "Open-ended questions",
    description:
      "Identify questions that can deepen discovery and uncover important decision factors.",
  },
  {
    title: "Top messages",
    description:
      "Prioritize the few messages most relevant to the customer and situation.",
  },
  {
    title: "Relevant anecdotes and metaphors",
    description:
      "Make complex ideas easier to communicate when an appropriate example can help.",
  },
  {
    title: "Insights and trends",
    description:
      "Surface context that may influence the customer's priorities or perspective.",
  },
  {
    title: "Potential action items",
    description: "Clarify practical next steps for moving the opportunity forward.",
  },
];

const applications = [
  {
    icon: Search,
    title: "First meetings and discovery",
    description:
      "Develop stronger questions and clarify what still needs to be learned.",
  },
  {
    icon: Activity,
    title: "Clinical, economic, and operational discussions",
    description:
      "Focus complex information around the issues most relevant to the customer.",
  },
  {
    icon: Building2,
    title: "Strategic-account conversations",
    description:
      "Prepare around stakeholder priorities, account dynamics, and opportunity objectives.",
  },
  {
    icon: ShieldAlert,
    title: "Objection and competitive situations",
    description:
      "Anticipate likely concerns and prepare the most relevant messages and questions.",
  },
  {
    icon: TrendingUp,
    title: "Opportunity advancement",
    description: "Clarify what needs to happen next to keep the opportunity moving.",
  },
  {
    icon: Compass,
    title: "Unfamiliar customers or stakeholders",
    description:
      "Create a stronger starting point when the seller has less experience with the situation.",
  },
];

const outcomes = [
  {
    title: "Stronger discovery",
    description:
      "Enter with questions that uncover customer priorities and opportunity gaps.",
  },
  {
    title: "More relevant messaging",
    description: "Focus the conversation on what matters to this customer.",
  },
  {
    title: "Greater confidence",
    description: "Prepare for concerns and situations before they arise.",
  },
  {
    title: "Clearer next steps",
    description:
      "Keep preparation connected to opportunity advancement and follow-through.",
  },
];

const categories = ["Prepare", "Practice", "Perform"];

const worksWith = [
  {
    href: "/prepare/field-intelligence",
    relation: "Research the account first",
    icon: Radar,
    name: "Field Intelligence",
    description:
      "Finds public account and HCP insights for planning and outreach.",
  },
  {
    href: "/practice/role-play-coaching",
    relation: "Rehearse the conversation",
    icon: MessagesSquare,
    name: "Role Play & Coaching",
    description:
      "Provides realistic conversation practice with immediate, actionable feedback.",
  },
  {
    href: "/platform/customer-communications",
    relation: "Follow up after the meeting",
    icon: Mail,
    name: "Customer Communications",
    description:
      "Drafts tailored outreach and follow-up across email, text, and voicemail.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Small presentational pieces                                               */
/* -------------------------------------------------------------------------- */

function SectionHeader({ eyebrow, title, description, pull, center, className = "", children }) {
  return (
    <div className={`sh${center ? " center" : ""} ${className}`.trim()}>
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {description && <p className="lead">{description}</p>}
      {pull && <p className="pull">{pull}</p>}
      {children}
    </div>
  );
}

function WarmCard({ icon: Icon, title, description }) {
  return (
    <div className="icard-v warm">
      <span className="chip-ic">
        <Icon {...iconProps} />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/*  Server component: no "use client", no state, no effects.                  */
/*  SEO metadata lives in the route's page.jsx (see app/.../page.jsx).        */
/* -------------------------------------------------------------------------- */

export default function PreCallPlanPage() {
  return (
    <main  id="pre-call-plan">
      {/* Hero */}
      <section className="hero cap-hero" aria-labelledby="pcp-title">
        <div className="container">
          <div>
            <div className="cap-lockup">
              <span className="cap-ic">
                <ClipboardList {...iconProps} />
              </span>
              <p className="cap-name">Pre-Call Plan</p>
            </div>

            <h1 id="pcp-title">Know what to ask, what to say, and what to do next.</h1>

            <p className="hero-lead">
              Give Conversia a few notes about the meeting and get a focused
              plan, grounded in your company intelligence.
            </p>

            <div className="actions">
              <Link className="btn lg" href={DEMO_HREF("hero")}>
                Request a Demo
              </Link>
              <Link className="arrow" href="#pcp-how">
                See how it works
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div
              className="browser"
              role="img"
              aria-label="Pre-Call Plan report showing open-ended questions, top three messages, and potential action items for an upcoming meeting."
            >
              <div className="browser-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>Pre-Call Plan</span>
              </div>

              <div className="mock">
                <div className="rep-meta">
                  {reportMeta.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                {reportSections.map(({ title, ordered, items }) => {
                  const List = ordered ? "ol" : "ul";
                  return (
                    <div className="rep-sec" key={title}>
                      <h5>{title}</h5>
                      <List>
                        {items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </List>
                    </div>
                  );
                })}
              </div>

              <div className="mock-src">
                <b>
                  <Layers {...iconProps} />
                  Grounded in
                </b>
                {groundedIn.map((source) => (
                  <span key={source}>{source}</span>
                ))}
              </div>
            </div>

            <figure className="q-inline mt-0">
              <blockquote>
                “Amazingly helpful. I print it before I go in on my calls.”
              </blockquote>
              <figcaption>
                <b>Thomas Daniels</b>, Account Executive, Seno Medical
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="surface-subtle" id="pcp-why">
        <div className="container">
          <SectionHeader
            eyebrow="Why it matters"
            title="Too much preparation happens in the parking lot."
            description="Reps prepare from scattered notes, CRM fields, and memory, often in the minutes between meetings. The best question often comes to mind after the meeting ends."
            pull="Pre-Call Plan puts the right questions, messages, and next steps in front of the rep before the conversation starts."
          />

          <div className="grid-3">
            {whyCards.map((card) => (
              <WarmCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="pcp-how">
        <div className="container">
          <SectionHeader
            center
            eyebrow="Focused preparation without a complex prompt"
            title="Add the context you have. Conversia turns it into a focused plan."
            description="Start with what you know about the meeting."
          />

          <div
            className="merge-flow"
            role="group"
            aria-label="How Pre-Call Plan builds a plan: what you know about the meeting and your company intelligence combine in Pre-Call Plan to produce a focused conversation."
          >
            <div className="mf-inputs">
              <div className="fpanel f-you">
                <p className="flabel">What you know</p>
                <ul className="fin">
                  {knownInputs.map(({ icon: Icon, title, description }) => (
                    <li key={title}>
                      <span className="fic">
                        <Icon {...iconProps} />
                      </span>
                      <div>
                        <h3>{title}</h3>
                        <p>{description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="fplus" aria-hidden="true">
                +
              </div>

              <div className="fpanel f-ci">
                <p className="flabel">
                  <Layers {...iconProps} />
                  Your company intelligence
                </p>
                <ul className="ci-rows">
                  {companyIntelligence.map(({ label, emphasized }) => (
                    <li key={label} className={emphasized ? "em" : undefined}>
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mf-merge" aria-hidden="true" />

            <div className="fnode f-cap">
              <span className="cap-ic inv">
                <ClipboardList {...iconProps} />
              </span>
              <strong>Pre-Call Plan</strong>
            </div>

            <div className="mf-down" aria-hidden="true" />

            <div className="fnode f-out">
              <strong>A focused conversation</strong>
            </div>
          </div>

          <div className="usage">
            <div className="usage-g">
              <span className="usage-l">Add context any way</span>
              <ul className="ways">
                {inputMethods.map(({ icon: Icon, label }) => (
                  <li key={label}>
                    <Icon {...iconProps} />
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="usage-g">
              <span className="usage-l">Use it on</span>
              <ul className="ways">
                {platforms.map(({ icon: Icon, label }) => (
                  <li key={label}>
                    <Icon {...iconProps} />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="pull mf-close">
            Every plan combines your customer context with company
            intelligence. No rebuilding the story from scratch.
          </p>
        </div>
      </section>

      {/* What you get */}
      <section className="surface-subtle" id="pcp-output">
        <div className="container">
          <div className={styles.brief}>
            <div className={styles.briefHead}>
              <SectionHeader
                className="mb-0"
                eyebrow="Built around the meeting ahead"
                title="A practical brief for navigating the conversation."
                description="Pre-Call Plan organizes the information into guidance sellers can use before and during an important interaction."
                pull="The objective is not more information. It is a clearer path through the conversation."
              />
            </div>

            <ol className={styles.briefList}>
              {briefItems.map(({ title, description }, index) => (
                <li key={title}>
                  <span className={styles.briefNumber} aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section id="pcp-applications">
        <div className="container">
          <SectionHeader
            center
            eyebrow="When the conversation matters"
            title="Prepare around the situation in front of you."
          />

          <div className="grid-3">
            {applications.map((card) => (
              <WarmCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="surface-subtle" id="pcp-value">
        <div className="container">
          <SectionHeader
            eyebrow="Outcomes"
            title="Go into the meeting more focused. Come out with a clearer next move."
          />

          <div className="grid-4">
            {outcomes.map(({ title, description }) => (
              <div className="info" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="surface-tint section-compact" id="pcp-proof">
        <div className="container">
          <figure className="q-bracket mt-0 py-0">
            <blockquote>
              “I am making progress in my deals and getting meetings because I
              am better prepared.”
            </blockquote>
            <figcaption>
              <b>Thomas Daniels</b>
              Account Executive, Seno Medical
            </figcaption>
          </figure>
          <p className={styles.proposedQuoteNote}>
            Proposed: switch to Q17 once its speaker is confirmed
          </p>
        </div>
      </section>

      {/* Works with */}
      <section className="works" id="pcp-works" aria-labelledby="pcp-works-title">
        <div className="container">
          <div className="w-head">
            <h2 id="pcp-works-title">Works with</h2>

            <ol className="w-cats" aria-label="Capability categories">
              {categories.map((category) => (
                <li
                  key={category}
                  aria-current={category === "Prepare" ? "true" : undefined}
                >
                  {category}
                </li>
              ))}
              <li className="sep" aria-hidden="true">
                |
              </li>
              <li>Enable</li>
            </ol>

            <p className="w-note">Pre-Call Plan is part of Prepare.</p>
          </div>

          <div className="wcards">
            {worksWith.map(({ href, relation, icon: Icon, name, description }) => (
              <Link className="wcard" href={href} key={name}>
                <span className="w-rel">{relation}</span>
                <span className="w-name">
                  <Icon {...iconProps} />
                  {name}
                </span>
                <span className="w-desc">{description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="surface-brand cta" id="pcp-get-started">
        <div className="container">
          <h2>Put a sharper plan behind the next customer conversation.</h2>
          <p>
            See how Conversia can turn opportunity context and company
            intelligence into practical preparation for your field team.
          </p>
          <Link className="btn lg" href={DEMO_HREF("closing")}>
            Request a Demo
          </Link>
        </div>
      </section>
    </main>
  );
}
