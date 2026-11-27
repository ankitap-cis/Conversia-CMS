import {
  Building2,
  Camera,
  FileSearch,
  FileText,
  Filter,
  FlaskConical,
  GraduationCap,
  Image,
  Keyboard,
  LayoutDashboard,
  Layers,
  Lightbulb,
  Mic,
  Monitor,
  Newspaper,
  PenLine,
  Radar,
  Route,
  ShieldCheck,
  Smartphone,
  Target,
  Upload,
} from "lucide-react";

const iconProps = {
  size: 20,
  strokeWidth: 1.8,
  "aria-hidden": "true",
  focusable: "false",
};

function HeroSection() {
  return (
    <section
      id="analyst"
      className="hero cap-hero"
      aria-labelledby="an-hero-title"
    >
      <div className="container">
        <div>
          <div className="cap-lockup">
            <span className="cap-ic" aria-hidden="true">
              <FileSearch {...iconProps} />
            </span>
            <p className="cap-name">Analyst</p>
          </div>

          <h1 id="an-hero-title">Turn complex information into insight teams can use.</h1>

          <p className="hero-lead">
            Get actionable commercial insight from complex clinical, economic,
            product, market, and customer data.
          </p>

          <div className="actions">
            <a className="btn lg" href="/contact?intent=demo&source=analyst&section=hero">
              Request a Demo
            </a>

            <a className="arrow" href="#an-how">
              See how it works
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="xform" role="img" aria-label="A dense health economics study becomes three short insights.">
            <div className="xsrc">
              <span className="tag">Source</span>
              <h4>Health economics study · 38 pages</h4>
              <div className="xline"></div>
              <div className="xline m"></div>
              <div className="xline"></div>
              <div className="xline s"></div>
              <div className="xline m"></div>
              <div className="xline"></div>
              <div className="xline s"></div>
            </div>

            <div className="xarrow" aria-hidden="true">→</div>

            <div className="xout">
              <div className="xcard">
                <h5>What matters</h5>
                Follow-up delays drive most of the cost difference.
              </div>

              <div className="xcard">
                <h5>Why it matters</h5>
                This buyer's finance team tracks the same cost line.
              </div>

              <div className="xcard">
                <h5>How to apply it</h5>
                Open with their follow-up volumes, then the study result.
              </div>
            </div>
          </div>

          <div className="mock-src solo">
            <b>
              <Layers {...iconProps} />
              Grounded in
            </b>
            <span>Your value story</span>
            <span>Claims guidance</span>
            <span>Account context</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const analystSteps = [
  {
    number: "1",
    numberClass: "p1",
    title: "Add source + additional context",
    description:
      "Upload documents, reports, articles, presentations, or other materials as well as any meaningful additional context.",
  },
  {
    number: "2",
    numberClass: "p3",
    title: "Define the role and purpose",
    description:
      "Tell Analyst who the output is for and what you are trying to accomplish.",
    examples: [
      "Prepare customer talking points",
      "Understand the implications of a study",
      "Interpret a financial analysis",
      "Identify issues relevant to an account",
      "Prepare information for internal discussion",
    ],
  },
  {
    number: "3",
    numberClass: "p5",
    title: "Choose how you want the output",
    description:
      "Specify the sections or format that would be most useful.",
    examples: [
      "Key findings",
      "Customer talking points",
      "Implications",
      "Questions to consider",
      "Recommended actions",
      "Executive summary",
    ],
  },
];

const analystContextMethods = [
  { label: "Type", Icon: Keyboard },
  { label: "Dictate", Icon: Mic },
  { label: "Upload files", Icon: Upload },
  { label: "Photos", Icon: Camera },
  { label: "Screenshots", Icon: Image },
];

const analystDevices = [
  { label: "Web", Icon: Monitor },
  { label: "Mobile", Icon: Smartphone },
];

function ExampleList({ examples }) {
  if (!examples) return null;

  return (
    <div className="ex">
      <b>Examples</b>
      {examples.map((example) => <span key={example}>{example}</span>)}
    </div>
  );
}

function UsageGroup({ label, items }) {
  return (
    <div className="usage-g">
      <span className="usage-l">{label}</span>
      <ul className="ways">
        {items.map(({ label: itemLabel, Icon }) => (
          <li key={itemLabel}><Icon {...iconProps} />{itemLabel}</li>
        ))}
      </ul>
    </div>
  );
}

function HowSection() {
  return (
    <section
      id="an-how"
      data-c="AN §3a How it works · SectionHeader · StepSequence ×3 (progression colors) · usage strip · result row"
    >
      <div className="container">
        <div className="sh">
          <div className="eyebrow">Analysis built around the question</div>
          <h2>Tell Analyst what you need to understand and why.</h2>
          <p className="lead">
            Start with the source material and a clear objective. Analyst uses
            it to focus, prioritize, and interpret the information within your
            compliance guidelines.
          </p>
        </div>

        <ol className="steps prog">
          {analystSteps.map(({ number, numberClass, title, description, examples }) => (
            <li className="step" key={number}>
              <span className={`snum ${numberClass}`}>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ExampleList examples={examples} />
            </li>
          ))}
        </ol>

        <div className="usage">
          <UsageGroup label="Add context any way" items={analystContextMethods} />
          <UsageGroup label="Use it on" items={analystDevices} />
        </div>

        <div className="result">
          <h3>Get an analysis shaped around the work you need to do.</h3>
          <p>
            The output can be copied and pasted into presentations, emails,
            account plans, training materials, or other documents.
          </p>
        </div>
      </div>
    </section>
  );
}

function MeaningSection() {
  return (
    <section
      id="an-meaning"
      className="surface-subtle"
      data-c="AN §2 Why it matters · SectionHeader · InfoCard question ×3"
    >
      <div className="container">
        <div className="sh">
          <div className="eyebrow">From information to insight</div>

          <h2>
            A summary tells you what the source says. Analyst helps explain
            what it means.
          </h2>

          <p className="lead">
            Commercial teams often work with complex studies, economic
            evidence, product materials, market research, and customer
            documents. The challenge is rarely just reading the material.
            It is determining:
          </p>
        </div>

        <div className="grid-3">
          <div className="icard-v">
            <span className="chip-ic">
              <Target {...iconProps} />
            </span>
            <h3>What matters?</h3>
            <p>
              Identify the findings most relevant to the commercial question.
            </p>
          </div>

          <div className="icard-v">
            <span className="chip-ic">
              <Lightbulb {...iconProps} />
            </span>
            <h3>Why does it matter?</h3>
            <p>
              Clarify the implications, evidence, and considerations behind
              those findings.
            </p>
          </div>

          <div className="icard-v">
            <span className="chip-ic">
              <Route {...iconProps} />
            </span>
            <h3>How can we use it?</h3>
            <p>
              Connect the insight to learning, planning, customer preparation,
              or communication.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function DifferenceSection() {
  return (
    <section id="an-difference" className="surface-subtle">
      <div className="container">
        <div className="sh center">
          <div className="eyebrow">Company-specific interpretation</div>
          <h2>Context changes what the information means.</h2>
          <p className="lead">
            The same study, dashboard, financial model, or customer document
            can lead to very different conclusions depending on the commercial
            situation. Analyst combines the source with the context your
            organization provides.
          </p>
        </div>

        <div className="merge-flow">
          <div className="mf-inputs">
            <div className="fpanel f-you">
              <p className="flabel">Your source and purpose</p>
              <ul className="fin">
                <li>
                  <span className="fic"><FileText {...iconProps} /></span>
                  <div>
                    <h3>Source information</h3>
                    <p>A study, dashboard, financial model, or customer document.</p>
                  </div>
                </li>
                <li>
                  <span className="fic"><Target {...iconProps} /></span>
                  <div>
                    <h3>Commercial purpose</h3>
                    <p>Analyst frames the information around the business question.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="fplus" aria-hidden="true">+</div>

            <div className="fpanel f-ci">
              <p className="flabel"><Layers {...iconProps} /> Your company intelligence</p>
              <ul className="ci-rows">
                <li className="em">
                  <div>Strategy<small>Commercial priorities and account strategy</small></div>
                </li>
                <li className="em">
                  <div>Approved Content<small>Messaging, product and clinical information</small></div>
                </li>
                <li>Customer Insights</li>
                <li>Expert Know-how</li>
                <li>Proven Practices</li>
              </ul>

              <aside className="ci-note" aria-labelledby="an-guidance-title">
                <h3 id="an-guidance-title">Guidance and guardrails</h3>
                <p>
                  Company-defined guidance helps Analyst recognize
                  interpretations, claims, or conclusions that may require
                  caution, qualification, or additional review. It helps keep
                  the analysis grounded in the context your organization wants
                  teams to use.
                </p>
              </aside>
            </div>
          </div>

          <div className="mf-merge" aria-hidden="true"></div>

          <div className="fnode f-cap">
            <span className="cap-ic inv" aria-hidden="true"><FileSearch {...iconProps} /></span>
            <strong>Analyst</strong>
          </div>

          <div className="mf-down" aria-hidden="true"></div>
          <div className="fnode f-out"><strong>Relevant commercial insight</strong></div>

          <div className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-[#c98a12] bg-[#fbf3df] px-5 py-3 text-center text-xs font-bold uppercase tracking-[0.08em] text-[#8a5d00]">
            <ShieldCheck {...iconProps} size={16} />
            <span>Following compliance guidelines</span>
          </div>

          <p className="mt-6 max-w-2xl text-center leading-relaxed text-brand-ink">
            <strong>The result is not simply a summary.</strong> It is an
            analysis shaped around the source, the purpose, the customer, and
            the way your organization works.
          </p>
        </div>
      </div>
    </section>
  );
}

function ApplicationsSection() {
  return (
    <section id="an-applications">
      <div className="container">
        <div className="sh">
          <div className="eyebrow">From complex input to practical commercial use</div>
          <h2>Understand what the information means. Then decide how to use it.</h2>
        </div>

        <div className="grid-3">
          <div className="icard-v warm">
            <span className="chip-ic"><Newspaper {...iconProps} /></span>
            <h3>Turn news and research into customer talking points</h3>
            <p>Analyze news articles, clinical papers, market reports, and other external information. Identify what matters and translate it into relevant points for customer conversations.</p>
          </div>

          <div className="icard-v warm">
            <span className="chip-ic"><FlaskConical {...iconProps} /></span>
            <h3>Interpret clinical and economic evidence</h3>
            <p>Distill studies, evidence, and economic analyses into findings, implications, considerations, and usable takeaways.</p>
          </div>

          <div className="icard-v warm">
            <span className="chip-ic"><LayoutDashboard {...iconProps} /></span>
            <h3>Make dashboards easier to act on</h3>
            <p>Interpret CRM dashboards, financial reports, performance dashboards, and business-case or ROI analyses. Help users understand what the numbers may indicate and what deserves attention.</p>
          </div>

          <div className="icard-v warm">
            <span className="chip-ic"><Building2 {...iconProps} /></span>
            <h3>Put customer context around the data</h3>
            <p>Connect dashboard findings or analysis to the customer, account, opportunity, or commercial situation. Turn information into more relevant questions, discussion points, and potential actions.</p>
          </div>

          <div className="icard-v warm">
            <span className="chip-ic"><Filter {...iconProps} /></span>
            <h3>Distill what can be communicated</h3>
            <p>Separate complex source material into concise points teams can understand and potentially use in internal or customer-facing work. Apply company intelligence and guidance when framing those takeaways.</p>
          </div>

          <div className="icard-v warm">
            <span className="chip-ic"><GraduationCap {...iconProps} /></span>
            <h3>Support learning and preparation</h3>
            <p>Turn dense information into clearer guidance for training, meeting preparation, account planning, and internal decision-making.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ValueSection() {
  return (
    <section id="an-value" className="surface-subtle">
      <div className="container">
        <div className="sh">
          <div className="eyebrow">Outcomes</div>
          <h2>Less time decoding information. More time using it.</h2>
        </div>

        <div className="grid-4">
          <div className="info"><h3>Less manual analysis</h3><p>Move more quickly through complex documents and data.</p></div>
          <div className="info"><h3>Faster understanding</h3><p>Identify the information most relevant to the question at hand.</p></div>
          <div className="info"><h3>Clearer interpretation</h3><p>Understand implications without piecing together multiple sources.</p></div>
          <div className="info"><h3>More useful communication</h3><p>Turn complex information into concise talking points and guidance.</p></div>
        </div>
      </div>
    </section>
  );
}

function ProofSection() {
  return (
    <section className="surface-tint section-compact" id="an-proof">
      <div className="container">
        <div className="sh center">
          <div className="eyebrow">In practice</div>
          <h2>From ROI spreadsheet to customer story.</h2>
        </div>

        <div className="story">
          <div className="story-c">
            <span className="story-l">Before</span>
            <p>
              One customer uses a detailed ROI calculator to quantify the
              financial and operational impact of its technology. But the
              spreadsheet outputs can be dense, making it difficult to quickly
              build a clear customer story.
            </p>
          </div>

          <div className="story-arrow" aria-hidden="true">→</div>

          <div className="story-c now">
            <span className="story-l">Now</span>
            <p>
              The team uploads calculator screenshots into Conversia and gets a
              concise, customer-ready narrative that highlights the most
              important implications for workflow, operations, and financial
              impact.
            </p>
          </div>
        </div>

        <figure className="q-bracket">
          <blockquote>
            “It's not just numbers. It's the story of how it will operationally
            impact them and the things they think about.”
          </blockquote>
          <figcaption>
            <b>Account Executive</b>
            Medical device company
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function WorksSection() {
  return (
    <section className="works" id="an-works">
      <div className="container">
        <div className="w-head">
          <h2>Works with</h2>
          <ol className="w-cats" aria-label="Capability categories">
            <li aria-current="true">Prepare</li>
            <li>Practice</li>
            <li>Perform</li>
            <li className="sep" aria-hidden="true">|</li>
            <li>Enable</li>
          </ol>
          <p className="w-note">Analyst is part of Prepare.</p>
        </div>

        <div className="wcards">
          <a className="wcard" href="/prepare/field-intelligence">
            <span className="w-rel">Gather the signals</span>
            <span className="w-name"><Radar {...iconProps} /> Field Intelligence</span>
            <span className="w-desc">Finds public account and HCP insights for planning and outreach.</span>
          </a>

          <a className="wcard" href="/prepare/pre-call-plan">
            <span className="w-rel">Bring insight to the meeting</span>
            <span className="w-name"><PenLine {...iconProps} /> Pre-Call Plan</span>
            <span className="w-desc">Turns opportunity context into messages, questions, and next steps.</span>
          </a>

          <a className="wcard" href="/enable/content-creator">
            <span className="w-rel">Turn insight into content</span>
            <span className="w-name"><PenLine {...iconProps} /> Content Creator</span>
            <span className="w-desc">Develops presentations, talk tracks, FAQs, training, and customer content from approved inputs.</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="surface-brand cta" id="an-get-started">
      <div className="container">
        <h2>Turn complex information into something your team can act on.</h2>
        <p>See how Analyst can help your teams move from documents, dashboards, and data to clearer commercial insight.</p>

        <a className="btn lg" href="/contact?intent=demo&source=analyst&section=closing">
          Request a Demo
        </a>
      </div>
    </section>
  );
}

export default function Analyst() {
  return (
    <>
      <HeroSection />
      <MeaningSection />
      <HowSection />
      <DifferenceSection />
      <ApplicationsSection />
      <ValueSection />
      <ProofSection />
      <WorksSection />
      <ClosingSection />
    </>
  );
}

