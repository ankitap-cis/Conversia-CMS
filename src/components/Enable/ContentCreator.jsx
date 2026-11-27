import Link from "next/link";
import Icon from "@/components/Icon";
import styles from "./ContentCreator.module.css";

function HeroSection() {
  return (
<>
{/* CCR §1 Hero · CapabilityLockup + Badge + Hero split + outcomeLine (B7) + MediaFrame browser (draft) + Quote inline (Q06) */}
<section data-c="CCR §1 CapabilityLockup + Badge · Hero split · outcomeLine · MediaFrame browser (draft) · Quote inline (Q06)">
  <div className="container">
    <div>
      <div className="mb-6 flex items-center gap-4"><span className="cap-ic" aria-hidden="true"><Icon name="pen-line" /></span><p className="cap-name">Content Creator</p></div>
      <span className="badge">For marketing, training, and enablement teams</span>
      <h1>Create commercial content from what your organization already knows.</h1>
      <p className="hero-lead">Start from your company intelligence and get strong working drafts your marketing, training, and enablement teams can refine.</p>
      <p className="outcome">Faster to a viable draft. More time for the judgment that makes it better.</p>
      <div className="actions">
        <Link className="btn lg" href="/contact?intent=demo&source=content-creator&section=hero">Request a Demo</Link>
        <a className="arrow" href="#ccr-how">See how it works</a>
      </div>
    </div>
    <div className="hero-visual">
      <div className="browser" role="img" aria-label="Content Creator working draft: a five-section customer presentation outline built from approved evidence and messaging, marked as a draft for team review.">
        <div className="browser-bar"><i></i><i></i><i></i><span>Content Creator · Working draft</span></div>
        <div className="mock">
          <div className="rep-meta"><span className="tag">Customer presentation</span><span className="tag">Audience: imaging leaders</span><span className="tag">Draft for review</span></div>
          <ol className="outline">
            <li><b>01</b><span><strong>The follow-up challenge</strong>What delays cost imaging teams today.</span></li>
            <li><b>02</b><span><strong>What the evidence shows</strong>Approved summary of the comparison study.</span></li>
            <li><b>03</b><span><strong>How the workflow changes</strong>A day in the life, before and after.</span></li>
            <li><b>04</b><span><strong>Questions to discuss</strong>Prompts for the department conversation.</span></li>
            <li><b>05</b><span><strong>Proposed next step</strong>A structured evaluation plan.</span></li>
          </ol>
        </div>
        <div className="mock-src"><b><Icon name="layers" />Grounded in</b><span>Approved evidence summary</span><span>Messaging framework</span><span>Customer insights</span></div>
      </div>
      <figure className="q-inline mt-0">
        <blockquote>“A presentation like this would take weeks. It's just incredible.”</blockquote>
        <figcaption><b>Bobby Mariencheck</b>, Senior Director, US Channel Partners &amp; Strategic Accounts, Seno Medical</figcaption>
      </figure>
    </div>
  </div>
</section>
</>
  );
}

function ChallengeSection() {
  return (
<>
{/* CCR §2 Why it matters · SectionHeader + ChipStrip list */}
<section className="surface-subtle" id="ccr-challenge" data-c="CCR §2 Why it matters · SectionHeader · ChipStrip list (inputs) · RichText · pull">
  <div className="container">
    <div className="split-head">
      <div className="sh mb-0">
        <div className="eyebrow">From knowledge to something people can use</div>
        <h2>The challenge is turning complex inputs into clear, effective content.</h2>
        <p className="lead">The work is not simply putting words on a page. It is deciding what matters, how to structure it, and how to communicate it for the audience in front of you.</p>
        <p className="pull">Content Creator gives the teams responsible for commercial content a stronger starting point.</p>
      </div>
      <div>
        <p className="strip-l">Healthcare commercial teams continually work across</p>
        <ul className="chiplist grid-cols-1"><li>Product and clinical information</li><li>Evidence and approved messaging</li><li>Customer needs and stakeholder priorities</li><li>Commercial strategy and proven practices</li><li>Audience, objective, and intended outcome</li></ul>
      </div>
    </div>
  </div>
</section>
</>
  );
}

function HowSection() {
  return (
<>
{/* CCR §3a How it works · StepSequence ×3 (seven steps compressed into three phases, 2026-10-22) */}
<section id="ccr-how" data-c="CCR §3a How it works · SectionHeader · StepSequence ×3 (Define / Generate / Refine, progression colors) · pull">
  <div className="container">
    <div className="sh">
      <div className="eyebrow">Guided content creation</div>
      <h2>Get to a strong working draft without starting from a blank page.</h2>
      <p className="lead">Content Creator is connected to your company intelligence, so the starting context is already there. Users then guide the work around the specific communication need.</p>
    </div>
    <ol className="steps prog" aria-label="Define, generate, refine">
      <li className="step"><span className="snum p1">1</span><h3>Define</h3><p>Choose the content type, set the brief, and add any supporting sources, such as clinical studies or product materials.</p><div className="ex"><b>The brief</b><span>Communication intent</span><span>Desired outcome</span><span>Primary audience</span><span>Customer pain points</span><span>Single most important message</span></div></li>
      <li className="step"><span className="snum p3">2</span><span className="always">Already connected</span><h3>Generate</h3><p>Conversia combines the brief with your company intelligence and produces a viable working draft the team can evaluate.</p></li>
      <li className="step"><span className="snum p5">3</span><h3>Refine</h3><p>Your experts sharpen the message and adjust emphasis, then move the content into your corporate Office or Google template for final review.</p></li>
    </ol>
    <p className="pull mf-close mt-12">The objective is not to remove human judgment. It is to get people to the point where their judgment has the most value.</p>
  </div>
</section>
</>
  );
}

function ContextSection() {
  return (
<>
{/* CCR §3b Company intelligence · convergence + human judgment */}
<section className="surface-subtle" id="ccr-context" data-c="CCR §3b SectionHeader centered · Diagram convergence (5 CI inputs, 2 emphasized, + warm Human judgment node)">
  <div className="container">
    <div className="sh center">
      <div className="eyebrow">Built from what your organization already knows</div>
      <h2>A better first draft starts with better context.</h2>
      <p className="lead">General-purpose AI can generate content from the information placed into a prompt. Content Creator starts with a deeper foundation.</p>
    </div>
    <div className="merge-flow" role="group" aria-label="Your company intelligence, the communication brief, and additional sources combine in Content Creator to produce a working draft. Human judgment then refines it into finished content.">
      <div className="mf-inputs">
        <div className="fpanel f-you">
          <p className="flabel">The request</p>
          <ul className="fin">
            <li><span className="fic"><Icon name="file-pen-line" /></span><div><h3>Communication brief</h3><p>Audience, purpose, intended outcome, customer needs, and the most important message.</p></div></li>
            <li><span className="fic"><Icon name="paperclip" /></span><div><h3>Additional sources</h3><p>Studies, research, product information, market materials, or other documents relevant to the specific content need.</p></div></li>
          </ul>
        </div>
        <div className="fplus" aria-hidden="true">+</div>
        <div className="fpanel f-ci">
          <p className="flabel"><Icon name="layers" />Your company intelligence</p>
          <ul className="ci-rows"><li>Strategy</li><li className="em"><div>Approved Content<small>Approved messaging, product and clinical information</small></div></li><li className="em"><div>Customer Insights<small>Customer needs and stakeholder priorities</small></div></li><li>Expert Know-how</li><li>Proven Practices</li></ul>
        </div>
      </div>
      <div className="mf-merge" aria-hidden="true"></div>
      <div className="fnode f-cap"><span className="cap-ic inv" aria-hidden="true"><Icon name="pen-line" /></span><strong>Content Creator</strong></div>
      <div className="mf-down" aria-hidden="true"></div>
      <div className="fnode f-out"><strong>Working draft</strong></div>
      <div className="mf-down warm" aria-hidden="true"></div>
      <div className="fnode f-human"><span className="hlbl"><Icon name="user-check" /><strong>Human judgment</strong></span><small>The experience of marketing, training, clinical, and commercial experts who refine the message and determine what should ultimately be used.</small></div>
      <div className="mf-down warm" aria-hidden="true"></div>
      <div className="fnode f-out"><strong>Finished content</strong></div>
    </div>
  </div>
</section>
</>
  );
}

function ApplicationsSection() {
  return (
<>
{/* CCR §4 When to use it · InfoCard icon ×6 (warm) + Notice */}
<section id="ccr-applications" data-c="CCR §4 SectionHeader · InfoCard icon ×6 (warm chips) · Notice info">
  <div className="container">
    <div className="sh">
      <div className="eyebrow">Built for the teams that own commercial content</div>
      <h2>Create once. Equip teams to use it consistently.</h2>
      <p className="lead">Content Creator supports marketing, training, and enablement teams responsible for developing and maintaining commercial materials.</p>
    </div>
    <div className="grid-3">
      <div className="icard-v warm"><span className="chip-ic"><Icon name="presentation" /></span><h3>Customer presentations and narratives</h3><p>Turn approved evidence, product information, and customer insight into a structured presentation story.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="messages-square" /></span><h3>Customer talk tracks</h3><p>Develop guidance that helps field teams communicate priority messages consistently.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="circle-help" /></span><h3>FAQs and objection guides</h3><p>Organize approved answers and considerations around recurring customer questions.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="graduation-cap" /></span><h3>Training and enablement</h3><p>Convert product, clinical, messaging, and commercial information into practical learning materials.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="flag" /></span><h3>Launch materials</h3><p>Translate new strategy, evidence, and positioning into resources that support commercial execution.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="globe" /></span><h3>Website and social content</h3><p>Develop alternative draft approaches for review and refinement by the teams responsible for external communications.</p></div>
    </div>
    <div className="notice"><Icon name="info" /><p>Content Creator helps <b>authorized content owners develop the materials that equip the field</b>. It is not positioned as a tool for individual sellers to independently create customer-facing collateral.</p></div>
  </div>
</section>
</>
  );
}

function ValueSection() {
  return (
<>
{/* CCR §5 Outcomes · InfoCard plain ×4 (skeleton rule 5) */}
<section className="surface-subtle" id="ccr-value" data-c="CCR §5 SectionHeader · Outcomes InfoCard plain ×4">
  <div className="container">
    <div className="sh">
      <div className="eyebrow">Outcomes</div>
      <h2>A stronger path from knowledge to finished content.</h2>
    </div>
    <div className="grid-4"><div className="info"><h3>Less blank-page work</h3><p>Move quickly from an idea or request to a viable starting point.</p></div><div className="info"><h3>Faster iteration</h3><p>Explore and refine approaches without recreating each draft from scratch.</p></div><div className="info"><h3>Better reuse of company intelligence</h3><p>Apply approved information and expertise across more commercial materials.</p></div><div className="info"><h3>Greater consistency</h3><p>Carry shared messaging and commercial practices across content.</p></div></div>
  </div>
</section>
</>
  );
}

function ProofSection() {
  return (
<>
{/* CCR §6 Proof · Quote bracket (Q21) */}
<section className="surface-tint section-compact" id="ccr-proof" data-c="CCR §6 Proof · SectionHeader centered · Quote bracket (Q21)">
  <div className="container">
    <div className="sh center mb-0">
      <div className="eyebrow">From source material to usable content</div>
      <h2>Spend less time assembling the first draft. More time making it better.</h2>
      <p className="lead">Content Creator helps teams move quickly from company intelligence and source material to structured content that can be reviewed, challenged, refined, and put to work.</p>
    </div>
    <figure className="q-bracket mt-6">
      <blockquote>“I use it for website content and social media, then run four or five iterations and combine the strongest ideas.”</blockquote>
      <figcaption><b>Alyssa Lopez</b>Marketing Specialist, Seno Medical</figcaption>
    </figure>
  </div>
</section>
</>
  );
}

function WorksSection() {
  return (
<>
{/* CCR §7 Works with · category track + LinkCard ×3 (site-profile §6b rule 3) */}
<section className="works" id="ccr-works" data-c="CCR §7 WorksWith · category track · LinkCard ×3">
  <div className="container">
    <div className="w-head">
      <h2>Works with</h2>
      <ol className="w-cats" aria-label="Capability categories"><li>Prepare</li><li>Practice</li><li>Perform</li><li className="sep" aria-hidden="true">|</li><li aria-current="true">Enable</li></ol>
      <p className="w-note">Content Creator is part of Enable.</p>
    </div>
    <div className="wcards"><Link className="wcard" href="/prepare/conversational-learning"><span className="w-rel">Turn content into learning</span><span className="w-name"><Icon name="graduation-cap" />Conversational Learning</span><span className="w-desc">Reinforces critical knowledge through interactive learning and coaching.</span></Link><Link className="wcard" href="/prepare/analyst"><span className="w-rel">Interpret the source material</span><span className="w-name"><Icon name="file-search" />Analyst</span><span className="w-desc">Turns complex clinical, economic, and commercial information into practical insights.</span></Link><Link className="wcard" href="/practice/role-play-coaching"><span className="w-rel">Build practice around new messaging</span><span className="w-name"><Icon name="messages-square" />Role Play &amp; Coaching</span><span className="w-desc">Provides realistic conversation practice with immediate, actionable feedback.</span></Link></div>
  </div>
</section>
</>
  );
}

function ClosingSection() {
  return (
<>
{/* CCR §8 Closing · CTABand brand */}
<section className="surface-brand cta" id="ccr-get-started" data-c="CCR §8 CTABand brand · one Button (demo)">
  <div className="container">
    <h2>Put more of your company intelligence to work.</h2>
    <p>See how Conversia can help marketing, training, and enablement teams get to stronger commercial content with less manual effort.</p>
    <Link className="btn lg" href="/contact?intent=demo&source=content-creator&section=closing">Request a Demo</Link>
  </div>
</section>
</>
  );
}

export default function ContentCreator() {
  return (
    <div className={styles.scope}>
      <HeroSection />
      <ChallengeSection />
      <HowSection />
      <ContextSection />
      <ApplicationsSection />
      <ValueSection />
      <ProofSection />
      <WorksSection />
      <ClosingSection />
    </div>
  );
}
