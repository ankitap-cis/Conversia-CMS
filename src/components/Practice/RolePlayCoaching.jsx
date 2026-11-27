import Link from "next/link";
import styles from "./RolePlayCoaching.module.css";
import {
  Building2,
  CalendarCheck,
  Check,
  ClipboardList,
  GraduationCap,
  Headphones,
  Keyboard,
  Layers,
  ListChecks,
  MessageCircle,
  MessagesSquare,
  Mic,
  ScanSearch,
  Shield,
  Video,
} from "lucide-react";

const iconProps = {
  size: 20,
  strokeWidth: 1.8,
  "aria-hidden": "true",
  focusable: "false",
};

const demoHref = (section) =>
  `/contact?intent=demo&source=role-play-coaching&section=${section}`;

const readinessGaps = [
  {
    Icon: Shield,
    title: "Practice before the stakes are real",
    description:
      "Let people work through difficult customer situations before they encounter them in the field.",
  },
  {
    Icon: ListChecks,
    title: "Make expectations explicit",
    description:
      "Reinforce the competencies, behaviors, messaging, and standards that define strong execution.",
  },
  {
    Icon: ScanSearch,
    title: "Find gaps earlier",
    description:
      "Identify areas for development before they affect an important customer interaction.",
  },
];

const configurationSteps = [
  {
    number: "1",
    numberClass: "p1",
    title: "Competencies",
    description:
      "Define the skills, behaviors, and performance standards teams should demonstrate. Competencies also establish how users are evaluated and coached.",
  },
  {
    number: "2",
    numberClass: "p3",
    title: "Customer personas",
    description:
      "Create realistic stakeholders with different roles, priorities, perspectives, and conversation styles.",
  },
  {
    number: "3",
    numberClass: "p5",
    title: "Scenarios",
    description:
      "Build clinical, economic, operational, and commercial situations grounded in approved messaging, content, and company guidance.",
  },
];

const companyIntelligence = [
  "Strategy",
  "Approved Content",
  "Customer Insights",
  "Expert Know-how",
  "Proven Practices",
];

const practiceModes = [
  {
    Icon: Building2,
    title: "Company-defined practice",
    description:
      "Training and enablement teams create structured scenarios around priority competencies, messages, customer situations, and business initiatives.",
    listLabel: "Use it for",
    items: [
      "Product or indication launches",
      "New-hire readiness",
      "Objection handling",
      "Clinical or economic conversations",
      "Messaging changes",
      "Certification",
    ],
    outcome: "A consistent standard across the team.",
  },
  {
    Icon: CalendarCheck,
    title: "Situation-specific practice",
    description:
      "Reps can create an ad hoc role play for a specific upcoming customer interaction.",
    listLabel: "Built from the real situation",
    items: [
      "Account",
      "Customer persona",
      "Objective",
      "Challenges",
      "Meeting context",
      "Documents or screenshots",
    ],
    outcome:
      "A highly realistic practice experience, tailored to the conversation ahead.",
  },
];

const userFeedback = [
  "Understand strengths in the conversation",
  "Identify specific development areas",
  "Review qualitative and quantitative feedback",
  "Surface potential messaging deviations",
  "Practice again and apply the coaching",
];

const leaderFeedback = [
  "See recurring gaps across people and scenarios",
  "Help training teams and managers set priorities",
  "Focus limited coaching time on the skills and behaviors that need it most",
];

const outcomes = [
  {
    title: "Stronger readiness",
    description: "Create more opportunities to practice before critical conversations.",
  },
  {
    title: "Earlier visibility",
    description: "Identify knowledge, messaging, and skill gaps sooner.",
  },
  {
    title: "More focused coaching",
    description: "Use practice evidence to prioritize manager and enablement attention.",
  },
  {
    title: "More scalable practice",
    description: "Extend structured coaching without a manager facilitating every session.",
  },
];

const worksWith = [
  {
    href: "/prepare/conversational-learning",
    relation: "Learn the material first",
    Icon: GraduationCap,
    name: "Conversational Learning",
    description:
      "Reinforces critical knowledge through interactive learning and coaching.",
  },
  {
    href: "/prepare/pre-call-plan",
    relation: "Plan the meeting you will rehearse",
    Icon: ClipboardList,
    name: "Pre-Call Plan",
    description:
      "Turns opportunity context into messages, questions, and next steps.",
  },
  {
    href: "/perform/private-chat-prompt-library",
    relation: "Get support in the field",
    Icon: MessageCircle,
    name: "Private Chat & Prompt Library",
    description:
      "Answers questions and completes work grounded in company intelligence, with reusable company-specific prompts.",
  },
];

function HeroSection() {
  return (
    <section className="hero cap-hero" id="role-play-coaching">
      <div className="container">
        <div>
          <div className="cap-lockup">
            <span className="cap-ic" aria-hidden="true">
              <MessagesSquare {...iconProps} />
            </span>
            <p className="cap-name">Role Play &amp; Coaching</p>
          </div>
          <h1>Build readiness for the conversations that matter.</h1>
          <p className="hero-lead">
            Rehearse realistic customer conversations with instant feedback,
            grounded in your messaging and standards.
          </p>
          <div className="actions">
            <a className="btn lg" href={demoHref("hero")}>Request a Demo</a>
            <a className="arrow" href="#rp-how">See how it works</a>
          </div>
        </div>

        <div className="hero-visual">
          <div
            className="browser"
            role="img"
            aria-label="Role Play session: a simulated hospital value analysis committee chair raises a budget concern, the user responds, and Conversia gives immediate feedback against company competencies."
          >
            <div className="browser-bar">
              <i></i><i></i><i></i><span>Role Play · Value analysis chair</span>
            </div>
            <div className="mock">
              <div className="rep-meta">
                <span className="tag">Scenario: committee review</span>
                <span className="tag">Competency: value framing</span>
              </div>
              <div className="bubble">
                <div className="who">Customer persona</div>
                Our committee already approved two imaging requests this
                quarter. What makes this one different?
              </div>
              <div className="bubble me">
                <div className="who">You</div>
                It addresses the follow-up backlog your radiologists raised,
                and the evaluation uses your own volumes.
              </div>
              <div className="fb">
                <div>
                  <span className="ok">Strength:</span> You connected value
                  to a problem the committee already owns.
                </div>
                <div>
                  <span className="try">Try instead:</span> Ask which criteria
                  the committee weighs most before you position the request.
                </div>
              </div>
            </div>
            <div className="mock-src">
              <b><Layers {...iconProps} />Grounded in</b>
              <span>Approved value story</span>
              <span>Value framing competency</span>
              <span>Committee persona</span>
            </div>
          </div>
          <figure className="q-inline">
            <blockquote>“The use of role play is giving me a ton of confidence.”</blockquote>
            <figcaption><b>Field team member</b>, MedTech company</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function GapSection() {
  return (
    <section className="surface-subtle" id="rp-gap">
      <div className="container">
        <div className="sh">
          <div className="eyebrow">From knowing to doing</div>
          <h2>Training completion does not guarantee field readiness.</h2>
          <p className="lead">
            Healthcare teams must do more than remember product information or
            approved messaging. They need to apply that knowledge while asking
            questions, responding to objections, interpreting customer needs,
            and adapting under pressure. Traditional training provides the
            foundation.
          </p>
          <p className="pull">Practice reveals whether someone can actually use it.</p>
        </div>
        <div className="grid-3">
          {readinessGaps.map(({ Icon, title, description }) => (
            <div className="icard-v warm" key={title}>
              <span className="chip-ic"><Icon {...iconProps} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowSection() {
  return (
    <section id="rp-how">
      <div className="container">
        <div className="sh center">
          <div className="eyebrow">Easy, AI-guided configuration</div>
          <h2>Build realistic practice fast.</h2>
          <p className="lead">
            Create company-specific scenarios using your approved messaging,
            product knowledge, customer context, and proven practices.
          </p>
        </div>
        <ol className="steps centered prog" aria-label="Configure what matters">
          {configurationSteps.map(({ number, numberClass, title, description }) => (
            <li className="step" key={number}>
              <span className={`snum ${numberClass}`}>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <div className="ci-strip ci-five">
          <span className="ci-l"><Layers {...iconProps} />Draws on your company intelligence</span>
          <ul>
            {companyIntelligence.map((item) => (
              <li className={item === "Approved Content" || item === "Proven Practices" ? "em" : ""} key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="pull mf-close">
          The objective is simple: make relevant, company-specific practice
          easier to create, maintain, and scale.
        </p>
      </div>
    </section>
  );
}

function ModesSection() {
  return (
    <section className="surface-subtle" id="rp-modes">
      <div className="container">
        <div className="sh">
          <div className="eyebrow">Practice when and where it matters</div>
          <h2>Standardize priority practice. Personalize preparation when it counts.</h2>
          <p className="lead">Role Play supports two complementary ways to build readiness.</p>
        </div>
        <div className="compare">
          {practiceModes.map(({ Icon, title, description, listLabel, items, outcome }) => (
            <div className="ccol pathcol" key={title}>
              <h3><span className="chip-ic"><Icon {...iconProps} /></span>{title}</h3>
              <p>{description}</p>
              <div>
                <span className="ex-l">{listLabel}</span>
                <ul className="ways">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <p className="path-out"><Check {...iconProps} />{outcome}</p>
            </div>
          ))}
        </div>
        <div className="usage">
          <div className="usage-g">
            <span className="usage-l">Build proficiency</span>
            <ul className="ways"><li><Keyboard {...iconProps} />Text</li><li><Mic {...iconProps} />Dictation</li></ul>
          </div>
          <div className="usage-g">
            <span className="usage-l">Rehearse realistically</span>
            <ul className="ways"><li><Headphones {...iconProps} />Audio</li><li><Video {...iconProps} />Video</li></ul>
          </div>
        </div>
        <p className="pull mf-close">
          The simulated customer stays in character while you decide how to
          navigate the conversation.
        </p>
      </div>
    </section>
  );
}

function FeedbackSection() {
  return (
    <section id="rp-feedback">
      <div className="container">
        <div className="sh">
          <div className="eyebrow">Practice. Feedback. Improve.</div>
          <h2>Give every practice session a coaching purpose.</h2>
          <p className="lead">
            Conversia evaluates the interaction against company-defined
            competencies and standards. Users receive immediate feedback that
            helps them understand what worked, what needs attention, and what
            to try differently next time.
          </p>
        </div>
        <div className="compare">
          <div className="ccol aud">
            <span className="eyebrow">For users</span>
            <h3>Individual feedback after every session</h3>
            <ul className="checks">
              {userFeedback.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="ccol aud">
            <span className="eyebrow">For leaders</span>
            <h3>A clearer view of where support is needed</h3>
            <ul className="checks">
              {leaderFeedback.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ValueSection() {
  return (
    <section className="surface-subtle" id="rp-value">
      <div className="container">
        <div className="sh">
          <div className="eyebrow">Outcomes</div>
          <h2>Readiness you can see before the customer does.</h2>
        </div>
        <div className="grid-4">
          {outcomes.map(({ title, description }) => (
            <div className="info" key={title}><h3>{title}</h3><p>{description}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProofSection() {
  return (
    <section className="surface-tint section-compact" id="rp-proof">
      <div className="container">
        <div className="sh center">
          <div className="eyebrow">In practice</div>
          <h2>Coaching that makes people think differently.</h2>
        </div>
        <div className="grid-2 rp-proof-grid">
          <figure className="qcard">
            <div className="theme">For the seller</div>
            <blockquote>
              It really does force you to analyze what you're saying... ‘You
              said this, did you consider saying that?’
            </blockquote>
            <figcaption><b>Field team member</b>MedTech company</figcaption>
          </figure>
          <figure className="qcard">
            <div className="theme">For the leader</div>
            <blockquote>
              It's given him more confidence in those conversations... he's
              doing much better without me there.
            </blockquote>
            <figcaption><b>Alex Hamlow</b>Chief Revenue Officer, Seno Medical</figcaption>
          </figure>
        </div>
        <p className="center-text body-sm">
          The value of practice is not simply repeating the conversation. It is
          seeing what you missed, adjusting your approach, and trying again
          before the customer is involved.
        </p>
      </div>
    </section>
  );
}

function WorksSection() {
  return (
    <section className="works" id="rp-works">
      <div className="container">
        <div className="w-head">
          <h2>Works with</h2>
          <ul className="w-cats" aria-label="Capability categories">
            <li>Prepare</li><li aria-current="true">Practice</li><li>Perform</li>
            <li className="sep" aria-hidden="true">|</li><li>Enable</li>
          </ul>
          <p className="w-note">Role Play &amp; Coaching is part of Practice.</p>
        </div>
        <div className="wcards">
          {worksWith.map(({ href, relation, Icon, name, description }) => (
            <Link className="wcard" href={href} key={name}>
              <span className="w-rel">{relation}</span>
              <span className="w-name"><Icon {...iconProps} />{name}</span>
              <span className="w-desc">{description}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="surface-brand cta" id="rp-get-started">
      <div className="container">
        <h2>Help your teams practice before the conversation matters.</h2>
        <p>
          See how Conversia can turn your messaging, customer situations,
          competencies, and commercial standards into practical role play and
          coaching.
        </p>
        <a className="btn lg" href={demoHref("closing")}>Request a Demo</a>
      </div>
    </section>
  );
}

export default function RolePlayCoaching() {
  return (
    <div className={styles.scope}>
      <HeroSection />
      <GapSection />
      <HowSection />
      <ModesSection />
      <FeedbackSection />
      <ValueSection />
      <ProofSection />
      <WorksSection />
      <ClosingSection />
    </div>
  );
}
