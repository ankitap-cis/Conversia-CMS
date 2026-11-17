
import Image from "next/image";
import {
  Users,
  Layers,
  ClipboardList,
  GraduationCap,
  Radar,
  FileSearch,
  MessagesSquare,
  MessageCircle,
  Mail,
  PenLine,
  MousePointerClick,
  Smartphone,
  Handshake,
  Cloud,
  KeyRound,
  Boxes,
  Lock,
  ShieldCheck,
  Trophy,
  TrendingUp,
  Expand,
  LayoutList,
  Settings2,
} from "lucide-react";

const ICONS = {
  users: Users,
  layers: Layers,
  "clipboard-list": ClipboardList,
  "graduation-cap": GraduationCap,
  radar: Radar,
  "file-search": FileSearch,
  "messages-square": MessagesSquare,
  "message-circle": MessageCircle,
  mail: Mail,
  "pen-line": PenLine,
  "mouse-pointer-click": MousePointerClick,
  smartphone: Smartphone,
  handshake: Handshake,
  cloud: Cloud,
  "key-round": KeyRound,
  boxes: Boxes,
  lock: Lock,
  "shield-check": ShieldCheck,
  trophy: Trophy,
  "trending-up": TrendingUp,
  expand: Expand,
  "layout-list": LayoutList,
  "settings-2": Settings2,
};

function Icon({ name, ...props }) {
  const LucideIcon = ICONS[name];

  if (!LucideIcon) return null;

  return <LucideIcon size={20} strokeWidth={1.8} {...props} />;
}

const capabilities = [
  {
    type: "Prepare",
    description: "Know what matters before the interaction.",
    className: "lm-prep",
    items: [
      {
        icon: "clipboard-list",
        title: "Pre-Call Plan",
        description:
          "Turn customer and opportunity context into a focused plan for the next interaction.",
        href: "#pre-call-plan",
      },
      {
        icon: "graduation-cap",
        title: "Conversational Learning",
        description:
          "Build and reinforce critical product, clinical, messaging, and commercial knowledge.",
        href: "#conversational-learning",
      },
      {
        icon: "radar",
        title: "Field Intelligence",
        description:
          "Surface relevant account, stakeholder, and market signals.",
        href: "#field-intelligence",
      },
      {
        icon: "file-search",
        title: "Analyst",
        description:
          "Turn complex clinical, economic, product, and customer information into practical insight.",
        href: "#analyst",
      },
    ],
  },
  {
    type: "Practice",
    description: "Build confidence before it counts.",
    items: [
      {
        icon: "messages-square",
        title: "Role Play & Coaching",
        description:
          "Rehearse realistic customer situations and receive immediate feedback against company-defined standards.",
        href: "#role-play-coaching",
      },
    ],
  },
  {
    type: "Perform",
    description: "Put company intelligence to work.",
    items: [
      {
        icon: "message-circle",
        title: "Private Chat & Prompt Library",
        description:
          "Access company-grounded answers and repeat proven commercial workflows without rebuilding the context each time.",
        href: "#private-chat-prompt-library",
      },
      {
        icon: "mail",
        title: "Customer Communications",
        description:
          "Turn customer, opportunity, and company context into more relevant outreach and follow-through.",
        href: "#customer-communications",
      },
    ],
  },
  {
    type: "Enable",
    description: "Equip the field with approved content.",
    className: "lm-en",
    items: [
      {
        icon: "pen-line",
        title: "Content Creator",
        description:
          "Turn approved company intelligence into presentations, talk tracks, FAQs, training, and other commercial content.",
        href: "#content-creator",
      },
    ],
  },
];

const adoptionCards = [
  {
    icon: "mouse-pointer-click",
    title: "Simple for field teams",
    description:
      "A guided experience without model selection, plugin decisions, or prompt-engineering requirements for common workflows.",
  },
  {
    icon: "smartphone",
    title: "Accessible where work happens",
    description:
      "Use Conversia across web, tablet, and mobile, whether preparing at a desk or closer to the customer interaction.",
  },
  {
    icon: "layers",
    title: "Grounded in company guidance",
    description:
      "Workflows can incorporate approved content, messaging, indications for use, company standards, and defined guardrails.",
  },
  {
    icon: "handshake",
    title: "Supported implementation",
    description:
      "Conversia combines the platform with hands-on commercial and AI enablement expertise to configure workflows, support adoption, and improve how the platform is used over time.",
    link: {
      text: "Explore Platform Services",
      href: "#platform-services",
    },
  },
];

const outcomes = [
  {
    icon: "trophy",
    title: "Win More",
    description:
      "Strengthen the execution factors behind customer engagement.",
    points: [
      "More strategic preparation",
      "Clearer, more consistent messaging",
      "Stronger discovery and opportunity execution",
      "Better customer follow-through",
    ],
  },
  {
    icon: "trending-up",
    title: "Ramp Faster",
    description:
      "Help people become confident and ready to perform.",
    points: [
      "Reinforce product, evidence, and messaging knowledge",
      "Practice critical conversations",
      "Identify readiness and development gaps",
      "Support launches and changing commercial strategies",
    ],
  },
  {
    icon: "expand",
    title: "Scale Smarter",
    description:
      "Extend expertise and support without proportionally increasing management burden.",
    points: [
      "Reduce repetitive searching and preparation",
      "Make expert knowledge easier to access",
      "Extend coaching and guidance across more people",
      "Standardize proven workflows",
      "Free capacity for higher-value commercial work",
    ],
  },
];

const trustItems = [
  { icon: "cloud", text: "AWS-hosted" },
  { icon: "key-round", text: "Controlled access" },
  {
    icon: "boxes",
    text: "Customer data isolated by organization",
  },
  { icon: "lock", text: "Encryption protections" },
  {
    icon: "shield-check",
    text: "Customer content is not used to train public models",
  },
];

const foundationItems = [
  "Strategy",
  "Approved Content",
  "Customer Insights",
  "Expert Know-how",
  "Proven Practices",
];

function Foundation({ link = false }) {
  return (
    <div className="foundation">
      <div className="f-label">
        <Icon name="layers" />
        {link
          ? "Powered by your Company Intelligence"
          : "Your company intelligence"}
      </div>

      <ul>
        {foundationItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {link && (
        <a className="arrow f-link" href="#company-intelligence-system">
          Explore the Company Intelligence System
        </a>
      )}
    </div>
  );
}

function SectionHeader({ eyebrow, title, description, center = false }) {
  return (
    <div className={`sh${center ? " center" : ""}`}>
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {description && <p className="lead">{description}</p>}
    </div>
  );
}

function CapabilityCard({ item }) {
  return (
    <a className="lm-i" href={item.href}>
      <span className="chip-ic">
        <Icon name={item.icon} />
      </span>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </a>
  );
}

function CapabilityGroup({ group }) {
  return (
    <div className={`lm-g ${group.className || ""}`}>
      <p className="lm-pill">{group.type}</p>
      <p className="lm-d">{group.description}</p>

      {group.type === "Enable" && (
        <span className="aud-tag">
          <Icon name="users" />
          For marketing, training, and enablement teams
        </span>
      )}

      <div className="lm-items">
        {group.items.map((item) => (
          <CapabilityCard key={item.title} item={item} />
        ))}
      </div>
    </div>
  );
}

function PlatformPage({ hidden = false }) {
  return (
    <div
      className="page"
      id="platform-page"
      data-cta="pl-get-started"
      hidden={hidden}
    >
      {/* SEO Information */}
      <aside className="seo-note" aria-label="Page specifications">
        <div className="container">
          <b>SEO</b>
          <span>
            <i>Title:</i> AI Commercial Enablement Platform for MedTech ·
            Conversia AI
          </span>
          <span>
            <i>Meta:</i> One platform on one company intelligence foundation:
            AI workflows that help MedTech and life sciences teams prepare,
            practice, and perform.
          </span>
          <span>
            <i>URL:</i> /platform
          </span>
          <span>
            <i>Blueprint:</i> pages/platform.md v1.0 (PL1 to PL12)
          </span>
        </div>
      </aside>

      {/* PL §1 Hero */}
      <section className="hero" id="pl-top">
        <div className="container">
          <div>
            <div className="eyebrow">Conversia AI Platform</div>

            <h1 style={{ marginTop: "var(--space-4)" }}>
              Make great commercial execution repeatable.
            </h1>

            <p className="hero-lead">
              Conversia combines your company intelligence with practical AI
              workflows built for healthcare commercial teams, so people
              prepare smarter, practice what matters, and perform with greater
              consistency.
            </p>

            <div className="actions" style={{ marginTop: "var(--space-8)" }}>
              <a
                className="btn lg"
                href="#contact?intent=demo&source=platform&section=hero"
              >
                Request a Demo
              </a>
              <a className="arrow" href="#pl-capabilities">
                Explore the Capabilities
              </a>
            </div>
          </div>

          <div className="hero-visual" style={{ paddingBottom: 0 }}>
            <figure
              className="d1"
              role="img"
              aria-label="The Conversia AI Platform. Your company intelligence is the foundation for Prepare, Practice, Perform, and Enable."
            >
              <div className="d1-row">
                <div className="d1-card">
                  <p className="d1-cat">Prepare</p>
                  <ul>
                    <li>Research accounts</li>
                    <li className="d1-x">Plan the meeting</li>
                    <li className="d1-x">Understand the evidence</li>
                  </ul>
                </div>

                <div className="d1-card">
                  <p className="d1-cat">Practice</p>
                  <ul>
                    <li>Rehearse customer scenarios</li>
                    <li className="d1-x">Get immediate coaching</li>
                  </ul>
                </div>

                <div className="d1-card">
                  <p className="d1-cat">Perform</p>
                  <ul>
                    <li>Get company-grounded answers</li>
                    <li className="d1-x">
                      Tailor customer communications
                    </li>
                  </ul>
                </div>
              </div>

              <div className="d1-en">
                <p className="d1-cat">Enable</p>
                <p className="d1-en-t">
                  Draft presentations, talk tracks, and training
                </p>
                <span className="d1-tag">
                  <Icon name="users" />
                  For marketing, training, and enablement teams
                </span>
              </div>

              <div className="d1-up" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>

              <div className="foundation d1-base">
                <div className="f-label">
                  <Icon name="layers" />
                  Your company intelligence
                </div>
                <ul>
                  {foundationItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* PL §2 Capabilities */}
      <section className="surface-subtle" id="pl-capabilities">
        <div className="container wide">
          <SectionHeader
            eyebrow="In the flow of commercial work"
            title="One foundation. Different workflows for the moments that matter."
            description="The same company intelligence supports different teams, decisions, and customer situations."
          />

          <div className="lm">
            {capabilities.map((group) => (
              <CapabilityGroup key={group.type} group={group} />
            ))}
          </div>

          <Foundation link />
        </div>
      </section>

      {/* PL §3 Adoption and Trust */}
      <section id="pl-adoption">
        <div className="container">
          <SectionHeader
            eyebrow="Practical AI for healthcare commercial teams"
            title="Powerful enough for complex work. Simple enough to use every day."
            description="AI creates value only when people trust it, understand it, and incorporate it into the way they work. Conversia is designed around that reality."
          />

          <div className="pl-adopt">
            <div className="pl-cards">
              {adoptionCards.map((card) => (
                <div className="icard-v" key={card.title}>
                  <span className="chip-ic">
                    <Icon name={card.icon} />
                  </span>

                  <h3>{card.title}</h3>
                  <p>{card.description}</p>

                  {card.link && (
                    <a className="arrow" href={card.link.href}>
                      {card.link.text}
                    </a>
                  )}
                </div>
              ))}
            </div>

            <figure
              className="devices"
              role="img"
              aria-label="Conversia platform displayed on a laptop and mobile phone."
            >
              <div className="dv-laptop">
                <div className="dv-screen">
                    {/* <Image
                      src={"/"}
                      alt="img"
                      width={500}
                      height={300}
                    /> */}
                </div>
                <div className="dv-base" aria-hidden="true" />
              </div>

              <div className="phone dv-phone">
                <Image
                  className="dv-shot"
                  src="/"
                  width={600}
                  height={888}
                  alt="Conversia private chat displayed on a mobile phone"
                  sizes="(max-width: 768px) 45vw, 25vw"
                />
              </div>

              <div className="mock-src solo dv-src">
                <b>
                  <Icon name="layers" />
                  Grounded in
                </b>
                <span>Approved messaging</span>
                <span>Clinical evidence</span>
                <span>Objection guidance</span>
              </div>
            </figure>
          </div>

          <div className="why-trust">
            <p className="strip-l">Private and managed</p>

            <ul className="trust-band" aria-label="Private and managed">
              {trustItems.map((item) => (
                <li key={item.text}>
                  <span className="tb-ic">
                    <Icon name={item.icon} />
                  </span>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PL §4 Outcomes and Proof */}
      <section className="surface-subtle" id="pl-outcomes">
        <div className="container">
          <SectionHeader
            center
            eyebrow="From AI capability to commercial capacity"
            title="Help more people execute strong commercial practices more consistently."
            description="Conversia is designed to support three broad business outcomes."
          />

          <div className="pillars">
            {outcomes.map((outcome) => (
              <div className="pillar" key={outcome.title}>
                <span className="chip-ic">
                  <Icon name={outcome.icon} />
                </span>

                <h3>{outcome.title}</h3>

                <p className="def">{outcome.description}</p>

                <ul className="checks">
                  {outcome.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PL §5 Getting Started */}
      <section className="section-compact" id="pl-start">
        <div className="container">
          <SectionHeader
            eyebrow="Getting started"
            title="Choose a plan. Get hands-on help to launch."
          />

          <div className="grid-2 pl-start">
            <a className="lcard" href="#pricing-page">
              <span className="chip-ic">
                <Icon name="layout-list" />
              </span>
              <h3>Compare plans</h3>
              <p>
                Start focused with Role Play &amp; Coaching, or bring all
                eight capabilities across the commercial workflow.
              </p>
            </a>

            <a className="lcard" href="#platform-services">
              <span className="chip-ic">
                <Icon name="settings-2" />
              </span>
              <h3>Implementation and enablement</h3>
              <p>
                Platform Services set up your company intelligence, launch
                priority workflows, and keep adoption improving. Scoped and
                priced separately.
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* PL §6 Closing CTA */}
      <section className="surface-brand cta" id="pl-get-started">
        <div className="container">
          <h2>
            Put your company intelligence into the flow of commercial work.
          </h2>

          <p>
            See how Conversia can help your teams prepare, practice, perform,
            and improve with company-specific AI built around the way your
            organization works.
          </p>

          <a
            className="btn lg"
            href="#contact?intent=demo&source=platform&section=closing"
          >
            Request a Demo
          </a>
        </div>
      </section>
    </div>
  );
}

export default PlatformPage;