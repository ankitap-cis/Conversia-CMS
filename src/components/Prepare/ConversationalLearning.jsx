import {
  ClipboardList,
  Flag,
  GraduationCap,
  Layers,
  MessageSquare,
  PenLine,
  RefreshCw,
  Repeat,
  Route,
  Target,
  UserPlus,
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
    <section
      id="conversational-learning"
      className="hero cap-hero"
      aria-labelledby="cl-hero-title"
    >
      <div className="container">
        <div className="hero-content">
          <div className="cap-lockup">
            <span className="cap-ic" aria-hidden="true">
              <GraduationCap {...iconProps} />
            </span>

            <p className="cap-name">Conversational Learning</p>
          </div>

          <h1 id="cl-hero-title">
            Make critical company knowledge easier to learn and use.
          </h1>

          <p className="hero-lead">
            Turn approved knowledge and best practices into guided,
            role-based learning through interactive text or voice.
          </p>

          <div className="actions">
            <a
              className="btn lg"
              href="/contact?intent=demo&source=conversational-learning&section=hero"
            >
              Request a Demo
            </a>

            <a className="arrow" href="#cl-how">
              See how it works
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div
            className="browser"
            role="img"
            aria-label="Conversational Learning session showing a learner interacting with an AI coach, receiving an explanation, and answering a follow-up question."
          >
            <div className="browser-bar">
              <i aria-hidden="true" />
              <i aria-hidden="true" />
              <i aria-hidden="true" />
              <span>Conversational Learning · Evidence basics</span>
            </div>

            <div className="mock">
              <div className="rep-meta">
                <span className="tag">Module: launch evidence</span>
                <span className="tag">Role: account executive</span>
              </div>

              <div className="bubble">
                <div className="who">AI coach</div>
                The study compared follow-up recall rates across two imaging
                workflows. What do you think a department chair would care
                about first?
              </div>

              <div className="bubble me">
                <div className="who">You</div>
                Probably the recall rate. But how do I explain the study
                design simply?
              </div>

              <div className="bubble">
                <div className="who">AI coach</div>
                Start with who was studied and for how long, then the one
                comparison that matters. Want to try explaining it in two
                sentences?
              </div>
            </div>

            <div className="mock-src">
              <b>
                <Layers {...iconProps} />
                Grounded in
              </b>

              <span>Approved evidence summary</span>
              <span>Launch messaging</span>
              <span>Account executive learning path</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowSection() {
  return (
    <section id="cl-how">
      <div className="container">
        <div className="sh center">
          <div className="eyebrow">Company-specific learning</div>
          <h2>Turn approved knowledge into guided learning for the people who need it.</h2>
          <p className="lead">
            Training and enablement teams define the learning experience around
            the organization's priorities.
          </p>
        </div>

        <div className="merge-flow">
          <div className="mf-inputs">
            <div className="fpanel f-you">
              <p className="flabel">What your team defines</p>
              <ul className="fin">
                <li>
                  <span className="fic"><Target {...iconProps} /></span>
                  <div>
                    <h3>Learning objectives</h3>
                    <p>Define what the learner should understand and be able to apply.</p>
                  </div>
                </li>
                <li>
                  <span className="fic"><Users {...iconProps} /></span>
                  <div>
                    <h3>Role context</h3>
                    <p>Shape the experience around what different teams and roles need to know.</p>
                  </div>
                </li>
                <li>
                  <span className="fic"><Route {...iconProps} /></span>
                  <div>
                    <h3>Expected application</h3>
                    <p>Connect knowledge to the customer situations and commercial work where it matters.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="fplus" aria-hidden="true">+</div>

            <div className="fpanel f-ci">
              <p className="flabel"><Layers {...iconProps} /> Your company intelligence</p>
              <ul className="ci-rows">
                <li>Strategy</li>
                <li className="em">
                  <div>
                    Approved Content
                    <small>Product, clinical, evidence, and messaging content</small>
                  </div>
                </li>
                <li>Customer Insights</li>
                <li className="em">
                  <div>
                    Expert Know-how
                    <small>How your best people explain and apply it</small>
                  </div>
                </li>
                <li>Proven Practices</li>
              </ul>
            </div>
          </div>

          <div className="mf-merge" aria-hidden="true"></div>
          <div className="fnode f-cap">
            <span className="cap-ic inv" aria-hidden="true"><GraduationCap {...iconProps} /></span>
            <strong>Conversational Learning</strong>
          </div>
          <div className="mf-down" aria-hidden="true"></div>
          <div className="fnode f-out"><strong>Guided, role-based learning</strong></div>
        </div>
      </div>
    </section>
  );
}

function ApplicationsSection() {
  return (
    <section className="surface-subtle" id="cl-applications">
      <div className="container">
        <div className="sh">
          <div className="eyebrow">Practical application</div>
          <h2>Reinforce knowledge when the business needs teams to change.</h2>
        </div>

        <div className="grid-4">
          <div className="icard-v warm">
            <span className="chip-ic" aria-hidden="true"><UserPlus {...iconProps} /></span>
            <h3>New-hire onboarding</h3>
            <p>Build foundational product, market, messaging, and customer knowledge more consistently.</p>
          </div>

          <div className="icard-v warm">
            <span className="chip-ic" aria-hidden="true"><Flag {...iconProps} /></span>
            <h3>Product and indication launches</h3>
            <p>Help teams learn new evidence, positioning, customer situations, and commercial priorities.</p>
          </div>

          <div className="icard-v warm">
            <span className="chip-ic" aria-hidden="true"><RefreshCw {...iconProps} /></span>
            <h3>Messaging and strategy changes</h3>
            <p>Reinforce what changed, why it matters, and how teams should apply it.</p>
          </div>

          <div className="icard-v warm">
            <span className="chip-ic" aria-hidden="true"><Repeat {...iconProps} /></span>
            <h3>Ongoing knowledge reinforcement</h3>
            <p>Give people a way to revisit important topics after formal training ends.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function OngoingSection() {
  return (
    <section className="surface-subtle" id="cl-ongoing">
      <div className="container">
        <div className="sh">
          <div className="eyebrow">From training event to ongoing learning</div>
          <h2>Important knowledge should not disappear when training ends.</h2>
          <p className="lead">
            New hires, launches, evidence updates, and strategy changes bring a
            lot of information at once. Formal training creates the foundation.
            People still need to ask questions, clarify difficult material, and
            come back to it later.
          </p>
          <p className="pull">
            Conversational Learning keeps an AI coach available whenever
            reinforcement is needed.
          </p>
        </div>

        <ol className="steps prog">
          <li className="step">
            <span className="snum p1" aria-hidden="true">1</span>
            <h3>Learn</h3>
            <p>Follow structured, role-relevant guidance on priority topics.</p>
          </li>
          <li className="step">
            <span className="snum p2" aria-hidden="true">2</span>
            <h3>Understand</h3>
            <p>Ask questions, check understanding, and go deeper on difficult clinical, economic, or commercial topics.</p>
          </li>
          <li className="step">
            <span className="snum p4" aria-hidden="true">3</span>
            <h3>Revisit</h3>
            <p>Return to important concepts during onboarding, launches, or everyday work.</p>
          </li>
          <li className="step">
            <span className="snum p5" aria-hidden="true">4</span>
            <h3>Apply</h3>
            <p>Connect knowledge to customer situations and commercial work.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ProofSection() {
  return (
    <section className="surface-tint section-compact" id="cl-proof">
      <div className="container">
        <div className="sh center mb-0">
          <div className="eyebrow">In practice</div>
          <h2>Learning that helps people understand, engage, and apply.</h2>
          <p className="lead">
            Seno Medical turned its sales playbook into a conversational Deal
            Coach that helps sellers apply proven practices to active deals.
          </p>
        </div>
        <figure className="q-bracket mt-6">
          <blockquote>
            “The Deal Coach can be really surgical. I mean, real strategic and
            specific.”
          </blockquote>
          <figcaption>
            <b>Bobby Mariencheck</b>
            Senior Director, US Channel Partners &amp; Strategic Accounts, Seno
            Medical
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function ValueSection() {
  return (
    <section id="cl-value">
      <div className="container">
        <div className="sh">
          <div className="eyebrow">Outcomes</div>
          <h2>Knowledge people can use when the conversation begins.</h2>
        </div>

        <div className="grid-4">
          <div className="info">
            <h3>More consistent onboarding</h3>
            <p>Build foundational knowledge the same way across teams and regions.</p>
          </div>

          <div className="info">
            <h3>Faster readiness for change</h3>
            <p>Help teams absorb launches, evidence updates, and messaging changes sooner.</p>
          </div>

          <div className="info">
            <h3>Deeper understanding</h3>
            <p>Let people ask questions and clarify difficult material instead of memorizing it.</p>
          </div>

          <div className="info">
            <h3>Better application</h3>
            <p>Connect knowledge to the customer situations where it matters.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorksSection() {
  return (
    <section className="works" id="cl-works">
      <div className="container">
        <div className="w-head">
          <h2>Works with</h2>

          <ol className="w-cats">
            <li aria-current="true">Prepare</li>
            <li>Practice</li>
            <li>Perform</li>
            <li className="sep" aria-hidden="true">|</li>
            <li>Enable</li>
          </ol>

          <p className="w-note">Conversational Learning is part of Prepare.</p>
        </div>

        <div className="wcards">
          <a className="wcard" href="/practice/role-play-coaching">
            <span className="w-rel">Then practice using it</span>
            <span className="w-name">
              <MessageSquare {...iconProps} />
              Role Play &amp; Coaching
            </span>
            <span className="w-desc">
              Provides realistic conversation practice with immediate,
              actionable feedback.
            </span>
          </a>

          <a className="wcard" href="/prepare/pre-call-plan">
            <span className="w-rel">Apply it to a real meeting</span>
            <span className="w-name">
              <ClipboardList {...iconProps} />
              Pre-Call Plan
            </span>
            <span className="w-desc">
              Turns opportunity context into messages, questions, and next
              steps.
            </span>
          </a>

          <a className="wcard" href="/enable/content-creator">
            <span className="w-rel">Build the learning materials</span>
            <span className="w-name">
              <PenLine {...iconProps} />
              Content Creator
            </span>
            <span className="w-desc">
              Develops presentations, talk tracks, FAQs, training, and customer
              content from approved inputs.
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="surface-brand cta" id="cl-get-started">
      <div className="container">
        <div className="eyebrow">Build knowledge into everyday execution</div>
        <h2>Make important knowledge easier to access, understand, and reinforce.</h2>

        <p>
          See how Conversia can turn your approved content and company intelligence
          into guided learning built around your teams, roles, and priorities.
        </p>

        <a
          className="btn lg"
          href="/contact?intent=demo&source=conversational-learning&section=closing"
        >
          Request a Demo
        </a>
      </div>
    </section>
  );
}

export default function ConversationalLearning() {
  return (
    <>
      <HeroSection />
      <OngoingSection />
      <HowSection />
      <ApplicationsSection />
      <ValueSection />
      <ProofSection />
      <WorksSection />
      <ClosingSection />
    </>
  );
}
