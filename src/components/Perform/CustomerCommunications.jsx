import Link from "next/link";
import Icon from "@/components/Icon";
import styles from "./CustomerCommunications.module.css";

function HeroSection() {
  return (
<>
{/* CC §1 Hero · CapabilityLockup + Hero split + MediaFrame browser (email) + Quote inline placeholder (Q05) */}
<section className="hero cap-hero" data-c="CC §1 CapabilityLockup · Hero split · MediaFrame browser (email) · Quote inline (Q05 when approved)">
  <div className="container">
    <div>
      <div className="cap-lockup"><span className="cap-ic" aria-hidden="true"><Icon name="mail" /></span><p className="cap-name">Customer Communications</p></div>
      <h1>Follow up with communication that moves the conversation forward.</h1>
      <p className="hero-lead">Turn what you know about the customer into a clear, company-aligned email, text, or voicemail.</p>
      <div className="actions">
        <Link className="btn lg" href="/contact?intent=demo&source=customer-communications&section=hero">Request a Demo</Link>
        <a className="arrow" href="#cc-how">See how it works</a>
      </div>
    </div>
    <div className="hero-visual">
      <div className="browser" role="img" aria-label="Customer Communications draft: a post-meeting follow-up email that recaps the customer's priority, reinforces one key message, asks a question, and proposes a next step, with one phrase flagged for review.">
        <div className="browser-bar"><i></i><i></i><i></i><span>Meeting follow-up email</span></div>
        <div className="mock">
          <div className="email-h"><span>To: Director of Imaging Services</span><strong>Following up on Tuesday's conversation</strong></div>
          <p>Thank you for walking me through how your team schedules follow-up imaging. You mentioned that delays are the main concern for the new outpatient center.</p>
          <p>The evaluation we discussed is built around that question, using your own volumes.</p>
          <p>Would Thursday or Friday work to agree on success criteria with Dr. Patel?</p>
          <div className="review"><Icon name="flag" /><span>One phrase flagged for review against claims guidance.</span></div>
        </div>
        <div className="mock-src"><b><Icon name="layers" />Grounded in</b><span>Approved messaging</span><span>Claims guidance</span><span>Follow-up playbook</span></div>
      </div>
      <p className="q-ph mt-0"><b>PLACEHOLDER:</b> Q05 first sentence, as Quote inline, once its speaker is confirmed.</p>
    </div>
  </div>
</section>
</>
  );
}

function WhySection() {
  return (
<>
{/* CC §2 Why it matters · SectionHeader + pull + InfoCard icon ×3 (warm) · new 2026-10-22 (skeleton §6b) */}
<section className="surface-subtle" id="cc-why" data-c="CC §2 Why it matters · SectionHeader + pull · InfoCard icon ×3 (warm chips)">
  <div className="container">
    <div className="sh">
      <div className="eyebrow">Why it matters</div>
      <h2>Good meetings lose momentum in the follow-up.</h2>
      <p className="lead">After a meeting, reps rebuild the story from memory and a blank page. Messages arrive late, sound generic, or drift from approved language.</p>
      <p className="pull">Customer Communications turns what just happened into a relevant, company-aligned next message.</p>
    </div>
    <div className="grid-3">
      <div className="icard-v warm"><span className="chip-ic"><Icon name="timer" /></span><h3>Writing takes field time</h3><p>Drafting each email or text from scratch competes with time spent with customers.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="mail-x" /></span><h3>Generic messages get ignored</h3><p>Outreach that ignores the customer's situation rarely moves the conversation.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="shield-check" /></span><h3>Every message carries your brand</h3><p>Language needs to stay within approved messaging and claims guidance.</p></div>
    </div>
  </div>
</section>
</>
  );
}

function HowSection() {
  return (
<>
{/* CC §3a How it works · StepSequence ×4 */}
<section id="cc-how" data-c="CC §3a How it works · SectionHeader · StepSequence ×4 (progression colors) · usage chips">
  <div className="container">
    <div className="sh">
      <div className="eyebrow">From customer context to a useful draft</div>
      <h2>Tell Conversia who you are writing to and what needs to happen next.</h2>
      <p className="lead">The workflow is intentionally simple.</p>
    </div>
    <ol className="steps prog">
      <li className="step"><span className="snum p1">1</span><h3>Identify the customer and situation</h3><p>Provide your role, the customer, account, relationship, and relevant opportunity context.</p></li>
      <li className="step"><span className="snum p2">2</span><h3>Define what you need</h3><p>Choose the communication type and provide the purpose, key points, and desired next step.</p></li>
      <li className="step"><span className="snum p4">3</span><h3>Add the context you have</h3><p>Type or dictate notes. Add meeting details, instructions, screenshots, images, or relevant documents when useful.</p></li>
      <li className="step"><span className="snum p5">4</span><h3>Generate and review</h3><p>Conversia uses the information provided, together with company intelligence, to create a communication tailored to the situation. The result can be copied into the appropriate communication channel for review and use.</p></li>
    </ol>
    <div className="usage"><div className="usage-g"><span className="usage-l">Add context any way</span><ul className="ways"><li><Icon name="keyboard" />Type</li><li><Icon name="mic" />Dictate</li><li><Icon name="camera" />Photos</li><li><Icon name="file-text" />Documents</li></ul></div></div>
  </div>
</section>
</>
  );
}

function GroundedSection() {
  return (
<>
{/* CC §3b Company intelligence and guardrails · convergence */}
<section className="surface-subtle" id="cc-grounded" data-c="CC §3b SectionHeader centered · Diagram convergence (5 CI inputs, 2 emphasized) · pull">
  <div className="container">
    <div className="sh center">
      <div className="eyebrow">Customer-personalized. Company-grounded.</div>
      <h2>Relevance comes from more than knowing the customer.</h2>
      <p className="lead">Customer Communications combines the situation at hand with the company intelligence behind your organization.</p>
    </div>
    <div className="merge-flow" role="group" aria-label="Customer and opportunity context combine with your company intelligence, especially approved content and proven practices, in Customer Communications to produce a relevant communication.">
      <div className="mf-inputs">
        <div className="fpanel f-you">
          <p className="flabel">The customer</p>
          <ul className="fin"><li><span className="fic"><Icon name="user-round" /></span><div><h3>Customer and opportunity context</h3><p>Who the stakeholder is, what has happened, what matters to them, and where the opportunity stands.</p></div></li></ul>
        </div>
        <div className="fplus" aria-hidden="true">+</div>
        <div className="fpanel f-ci">
          <p className="flabel"><Icon name="layers" />Your company intelligence</p>
          <ul className="ci-rows"><li>Strategy</li><li className="em"><div>Approved Content<small>Messaging, evidence, indications, and claims guidance</small></div></li><li>Customer Insights</li><li>Expert Know-how</li><li className="em"><div>Proven Practices<small>Tone, follow-up practices, and next-step guidance</small></div></li></ul>
        </div>
      </div>
      <div className="mf-merge" aria-hidden="true"></div>
      <div className="fnode f-cap"><span className="cap-ic inv" aria-hidden="true"><Icon name="mail" /></span><strong>Customer Communications</strong></div>
      <div className="mf-down" aria-hidden="true"></div>
      <div className="fnode f-out"><strong>A relevant communication</strong></div>
    </div>
    <p className="mf-close text-lg">The objective is not simply personalization.</p>
    <p className="pull mf-close mt-2">It is communication that is relevant to the customer while remaining grounded in how your organization wants teams to engage.</p>
    <div className="notice mx-auto max-w-2xl"><Icon name="flag" /><p><b>Review before it is sent.</b> Where configured, Customer Communications flags language that may need additional review against your claims guidance, so reps can fix it before the message goes out.</p></div>
  </div>
</section>
</>
  );
}

function WorkflowsSection() {
  return (
<>
{/* CC §4 When to use it · InfoCard icon ×6 (warm) */}
<section id="cc-workflows" data-c="CC §4 SectionHeader · InfoCard icon ×6 (warm chips)">
  <div className="container">
    <div className="sh">
      <div className="eyebrow">Built around the messages teams send</div>
      <h2>Start with the job to be done.</h2>
    </div>
    <div className="grid-3">
      <div className="icard-v warm"><span className="chip-ic"><Icon name="mail-check" /></span><h3>Meeting Follow-Up Email</h3><p>Turn meeting notes into clear follow-up, reinforce important points, and establish the next step.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="send" /></span><h3>First-Touch Outreach Email</h3><p>Create stakeholder-relevant outreach grounded in the account, customer situation, and company messaging.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="list-ordered" /></span><h3>Multi-Touch Outreach Sequence</h3><p>Develop coordinated outreach that progresses the conversation across multiple touches.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="message-square" /></span><h3>Outreach Text</h3><p>Create a concise text suited to the relationship, situation, and desired response.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="voicemail" /></span><h3>Voicemail</h3><p>Prepare a focused voicemail that communicates why the conversation is worth continuing.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="users" /></span><h3>Stakeholder-Specific Communication</h3><p>Adapt approved messaging around the priorities of different clinical, economic, operational, or executive stakeholders.</p></div>
    </div>
  </div>
</section>
</>
  );
}

function ValueSection() {
  return (
<>
{/* CC §5 Outcomes · InfoCard plain ×4 (skeleton rule 5) */}
<section className="surface-subtle" id="cc-value" data-c="CC §5 SectionHeader · Outcomes InfoCard plain ×4">
  <div className="container">
    <div className="sh">
      <div className="eyebrow">Outcomes</div>
      <h2>Spend less time writing. Put more attention on the customer.</h2>
    </div>
    <div className="grid-4"><div className="info"><h3>Less manual drafting</h3><p>Start with customer and company context instead of a blank page.</p></div><div className="info"><h3>More relevant communication</h3><p>Connect outreach to the stakeholder, opportunity, and situation.</p></div><div className="info"><h3>Greater messaging consistency</h3><p>Make approved positioning and proven communication practices easier to apply.</p></div><div className="info"><h3>Faster follow-through</h3><p>Reduce friction between a customer interaction and the next communication.</p></div></div>
  </div>
</section>
</>
  );
}

function ProofSection() {
  return (
<>
{/* CC §6 Proof · Quote bracket (Q03) */}
<section className="surface-tint section-compact" id="cc-proof" data-c="CC §6 Proof · Quote bracket (Q03) · becomes ProofBand (Q05, Q03) when Q05 is approved">
  <div className="container">
    <figure className="q-bracket mt-0 py-0">
      <blockquote>“I've now got it incorporated into my everyday ritual with regard to prospecting... and communication.”</blockquote>
      <figcaption><b>Field team member</b>MedTech company</figcaption>
    </figure>
    <p className="text-center"><span className="ph">Becomes a ProofBand with Q05 once its speaker is confirmed</span></p>
  </div>
</section>
</>
  );
}

function WorksSection() {
  return (
<>
{/* CC §7 Works with · category track + LinkCard ×3 (site-profile §6b rule 3) */}
<section className="works" id="cc-works" data-c="CC §7 WorksWith · category track · LinkCard ×3">
  <div className="container">
    <div className="w-head">
      <h2>Works with</h2>
      <ol className="w-cats" aria-label="Capability categories"><li>Prepare</li><li>Practice</li><li aria-current="true">Perform</li><li className="sep" aria-hidden="true">|</li><li>Enable</li></ol>
      <p className="w-note">Customer Communications is part of Perform.</p>
    </div>
    <div className="wcards"><Link className="wcard" href="/prepare/pre-call-plan"><span className="w-rel">Plan the conversation</span><span className="w-name"><Icon name="clipboard-list" />Pre-Call Plan</span><span className="w-desc">Turns opportunity context into messages, questions, and next steps.</span></Link><Link className="wcard" href="/prepare/field-intelligence"><span className="w-rel">Personalize with account signals</span><span className="w-name"><Icon name="radar" />Field Intelligence</span><span className="w-desc">Finds public account and HCP insights for planning and outreach.</span></Link><Link className="wcard" href="/perform/private-chat-prompt-library"><span className="w-rel">Think through the next move</span><span className="w-name"><Icon name="message-circle" />Private Chat &amp; Prompt Library</span><span className="w-desc">Answers questions and completes work grounded in company intelligence, with reusable company-specific prompts.</span></Link></div>
  </div>
</section>
</>
  );
}

function ClosingSection() {
  return (
<>
{/* CC §8 Closing · CTABand brand */}
<section className="surface-brand cta" id="cc-get-started" data-c="CC §8 CTABand brand · one Button (demo)">
  <div className="container">
    <h2>Turn customer context into clearer follow-through.</h2>
    <p>See how Conversia can help your teams create relevant, company-aligned customer communications with less manual effort.</p>
    <Link className="btn lg" href="/contact?intent=demo&source=customer-communications&section=closing">Request a Demo</Link>
  </div>
</section>
</>
  );
}

export default function CustomerCommunications() {
  return (
    <div className={styles.scope}>
      <HeroSection />
      <WhySection />
      <HowSection />
      <GroundedSection />
      <WorkflowsSection />
      <ValueSection />
      <ProofSection />
      <WorksSection />
      <ClosingSection />
    </div>
  );
}
