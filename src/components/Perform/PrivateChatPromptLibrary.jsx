import Icon from "@/components/Icon";
import styles from "./PrivateChatPromptLibrary.module.css";

function HeroSection() {
  return (
<>
{/* PC §1 Hero · CapabilityLockup + Hero split + outcomeLine + MediaFrame phone + Quote inline (Q02) */}
<section className="hero cap-hero" data-c="PC §1 CapabilityLockup · Hero split · bullet list ×2 · MediaFrame phone">
  <div className="container">
    <div>
      <div className="cap-lockup"><span className="cap-ic" aria-hidden="true"><Icon name="message-circle" /></span><p className="cap-name">Private Chat &amp; Prompt Library</p></div>
      <h1>Put your company intelligence to work, every day.</h1>
      <ul className="hero-list cap-list">
        <li><Icon name="check" className="chk" /><span><b>Private Chat</b> gives teams instant, company-grounded support to answer questions, navigate situations, and get work done.</span></li>
        <li><Icon name="check" className="chk" /><span><b>The Prompt Library</b> turns your best workflows into reusable tools, so teams can apply proven approaches without starting from scratch.</span></li>
      </ul>
      <div className="actions">
        <a className="btn lg" href="/contact?intent=demo&amp;source=private-chat-prompt-library&amp;section=hero">Request a Demo</a>
        <a className="arrow" href="#pc-how">See how it works</a>
      </div>
    </div>
    <div className="hero-visual">
      <div className="phone" role="img" aria-label="Private Chat on a phone: a field user asks how to respond when a surgeon questions a study, and gets an answer grounded in the approved messaging guide and clinical summary.">
        <div className="mock">
          <div className="who text-center">Private Chat</div>
          <div className="bubble me">A surgeon says the study population doesn't match her patients. How should I respond?</div>
          <div className="bubble">Acknowledge the difference, then share the subgroup results in the approved summary. Avoid extending claims beyond the indication.<div><span className="src">Messaging guide</span><span className="src">Clinical summary</span></div></div>
          <div className="bubble me">What question could I ask next?</div>
        </div>
        <div className="mock-src"><b><Icon name="layers" />Grounded in</b><span>Messaging guide</span><span>Clinical summary</span><span>Indication guidance</span></div>
      </div>
    </div>
  </div>
</section>
</>
  );
}

function WhySection() {
  return (
<>
{/* PC §2 Why it matters · SectionHeader + pull + InfoCard icon ×3 (warm) · new 2026-10-22 (skeleton §6b) */}
<section className="surface-subtle" id="pc-why" data-c="PC §2 Why it matters · SectionHeader + pull · InfoCard icon ×3 (warm chips)">
  <div className="container">
    <div className="sh">
      <div className="eyebrow">Why it matters</div>
      <h2>General-purpose AI does not know your products, your evidence, or what your team can say.</h2>
      <p className="lead">When field teams use general-purpose AI, every user has to rebuild company context in a prompt, and the answers vary with each person's prompting skill.</p>
      <p className="pull">Private Chat starts from your company intelligence, so every answer begins from the same foundation.</p>
    </div>
    <div className="grid-3">
      <div className="icard-v warm"><span className="chip-ic"><Icon name="circle-help" /></span><h3>Answers without context</h3><p>General-purpose tools do not know your products, indications, or approved messaging.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="wand-sparkles" /></span><h3>Uneven prompting skills</h3><p>Results depend on how well each person writes and rewrites prompts.</p></div>
      <div className="icard-v warm"><span className="chip-ic"><Icon name="user-round" /></span><h3>Scarce expertise</h3><p>Your best commercial and clinical experts cannot answer every question from the field.</p></div>
    </div>
  </div>
</section>
</>
  );
}

function HowSection() {
  return (
<>
{/* PC §3 How it works · convergence (questions + company intelligence → field guidance) + usage strip (old §3 folded in) */}
<section id="pc-how" data-c="PC §3 How it works · SectionHeader centered · Diagram convergence (5 CI inputs, 2 emphasized) · usage strip · pull">
  <div className="container">
    <div className="sh center">
      <div className="eyebrow">Company intelligence built into the conversation</div>
      <h2>The answer is only useful if it reflects what your organization knows and what your team can say.</h2>
      <p className="lead">Commercial questions rarely exist in isolation. A useful answer may depend on the product, customer, clinical evidence, indication for use, commercial strategy, and approved messaging.</p>
    </div>
    <div className="merge-flow" role="group" aria-label="Questions and requests from the field and your company intelligence combine in Private Chat to produce field guidance. Approved content and expert know-how are emphasized.">
      <div className="mf-inputs">
        <div className="fpanel f-you qpanel">
          <p className="flabel">Questions and requests</p>
          <div className="qgrid">
            <div className="qcat"><p className="qcat-l"><Icon name="search" />Understand</p><ul><li>What could block adoption of our solution here?</li><li>What unmet clinical needs should I explore?</li></ul></div>
            <div className="qcat"><p className="qcat-l"><Icon name="clipboard-list" />Prepare</p><ul><li>Which evidence matters most to this stakeholder?</li><li>Tailor our value story for this hospital administrator.</li></ul></div>
            <div className="qcat"><p className="qcat-l"><Icon name="messages-square" />Engage</p><ul><li>Prepare me for a patient-selection discussion.</li><li>How should I explain this benefit using our approved messaging?</li></ul></div>
            <div className="qcat"><p className="qcat-l"><Icon name="trending-up" />Advance</p><ul><li>What's the best next action to advance this opportunity?</li><li>Build a stakeholder power map for this account.</li></ul></div>
          </div>
        </div>
        <div className="fplus" aria-hidden="true">+</div>
        <div className="fpanel f-ci">
          <p className="flabel"><Icon name="layers" />Your company intelligence</p>
          <ul className="ci-rows"><li>Strategy</li><li className="em"><div>Approved Content<small>Approved messaging, evidence, indications, and claims guidance</small></div></li><li>Customer Insights</li><li className="em"><div>Expert Know-how<small>How your commercial and clinical experts think through issues</small></div></li><li>Proven Practices</li></ul>
        </div>
      </div>
      <div className="mf-merge" aria-hidden="true"></div>
      <div className="fnode f-cap"><span className="cap-ic inv" aria-hidden="true"><Icon name="message-circle" /></span><strong>Private Chat</strong></div>
      <div className="mf-down" aria-hidden="true"></div>
      <div className="fnode f-out"><strong>Field guidance</strong></div>
    </div>
    <div className="usage">
      <div className="usage-g"><span className="usage-l">Ask any way</span><ul className="ways"><li><Icon name="keyboard" />Type</li><li><Icon name="mic" />Dictate</li><li><Icon name="audio-lines" />Voice mode</li><li><Icon name="paperclip" />Photos or documents</li></ul></div>
      <div className="usage-g"><span className="usage-l">Use it on</span><ul className="ways"><li><Icon name="monitor" />Web</li><li><Icon name="smartphone" />Mobile</li></ul></div>
    </div>
    <p className="pull mf-close">No model selection. No plugin decisions. No prompt engineering required for common workflows.</p>
  </div>
</section>
</>
  );
}

function PromptsSection() {
  return (
<>
{/* PC §4a Prompt Library · ComparisonColumns + prompt tiles */}
<section className="surface-subtle" id="pc-prompts" data-c="PC §4a SectionHeader · ComparisonColumns ×2 (equal) · Prompt Library panel ×12 · pull">
  <div className="container">
    <div className="sh">
      <div className="eyebrow">Reusable workflows without starting from scratch</div>
      <h2>Put proven prompts in reach of every user.</h2>
      <p className="lead">The Prompt Library turns important commercial workflows into reusable prompts built around how the organization wants the work approached. There are two ways prompts can be managed.</p>
    </div>
    <div className="compare">
      <div className="ccol"><h3><span className="chip-ic"><Icon name="building-2" /></span>Organization Prompts</h3><ul className="checks"><li>Created and managed by authorized administrators</li><li>When a prompt is updated, the latest version is available to all users</li><li>Use them for workflows where the organization wants a shared standard</li></ul></div>
      <div className="ccol"><h3><span className="chip-ic"><Icon name="user-round" /></span>Personal Prompts</h3><ul className="checks"><li>Created by individual users for recurring work that is useful to them</li><li>Save approaches they find effective</li><li>No change to the organization-wide library</li></ul></div>
    </div>
    <div className="plib">
      <div className="plib-head"><span className="plib-l"><Icon name="library" />In the Prompt Library</span></div>
      <ul className="plib-grid"><li><Icon name="sparkle" />Advance this opportunity</li><li><Icon name="sparkle" />Map the stakeholders</li><li><Icon name="sparkle" />Find adoption barriers</li><li><Icon name="sparkle" />Uncover unmet needs</li><li><Icon name="sparkle" />Diagnose the workflow</li><li><Icon name="sparkle" />Map the buying process</li><li><Icon name="sparkle" />Tailor the value story</li><li><Icon name="sparkle" />Handle an objection</li><li><Icon name="sparkle" />Compare the alternatives</li><li><Icon name="sparkle" />Prepare a demo script</li><li><Icon name="sparkle" />Create a training plan</li><li><Icon name="sparkle" />Build a shared buying plan</li></ul>
    </div>
    <p className="pull mf-close">Use organization prompts to scale what should be consistent. Use personal prompts to save what works for the individual.</p>
  </div>
</section>
</>
  );
}

function TrustSection() {
  return (
<>
{/* PC §4b Governance · TrustList band */}
<section id="pc-trust" data-c="PC §4b SectionHeader · TrustList band ×5">
  <div className="container">
    <div className="sh">
      <div className="eyebrow">Private, governed AI for everyday work</div>
      <h2>Extend company expertise without giving up control.</h2>
      <p className="lead">Private Chat operates within Conversia's managed environment.</p>
    </div>
    <ul className="trust-band" aria-label="Designed for trusted everyday use">
      <li><span className="tb-ic"><Icon name="cloud" /></span>AWS-hosted</li>
      <li><span className="tb-ic"><Icon name="key-round" /></span>Controlled access</li>
      <li><span className="tb-ic"><Icon name="boxes" /></span>Customer data isolated by organization</li>
      <li><span className="tb-ic"><Icon name="lock" /></span>Encryption protections</li>
      <li><span className="tb-ic"><Icon name="shield-check" /></span>Customer content is not used to train public models</li>
    </ul>
  </div>
</section>
</>
  );
}

function ValueSection() {
  return (
<>
{/* PC §5 Outcomes · InfoCard plain ×4 (skeleton rule 5) */}
<section className="surface-subtle" id="pc-value" data-c="PC §5 SectionHeader · Outcomes InfoCard plain ×4">
  <div className="container">
    <div className="sh">
      <div className="eyebrow">Outcomes</div>
      <h2>Company expertise, available whenever the field needs it.</h2>
    </div>
    <div className="grid-4"><div className="info"><h3>Faster access to relevant knowledge</h3><p>Spend less time searching across documents and systems.</p></div><div className="info"><h3>More consistent guidance</h3><p>Make approved messaging and proven practices easier to apply.</p></div><div className="info"><h3>Less prompt rebuilding</h3><p>Give teams reusable workflows instead of relying on individual prompt-writing skills.</p></div><div className="info"><h3>Broader access to expertise</h3><p>Make organizational know-how available beyond a small group of experienced people.</p></div></div>
  </div>
</section>
</>
  );
}

function ProofSection() {
  return (
<>
{/* PC §6 Proof · ProofBand ×3 */}
<section className="surface-tint" id="pc-proof" data-c="PC §6 Proof · SectionHeader centered · ProofBand ×3 (Q02, Q23, Q15)">
  <div className="container">
    <div className="sh center">
      <div className="eyebrow">In practice</div>
      <h2>What field teams say about everyday use.</h2>
    </div>
    <div className="grid-3">
      <figure className="qcard m-0"><div className="theme">Company knowledge</div><blockquote>It's incredible how it draws from our wealth of knowledge.</blockquote><figcaption><b>Field team member</b>MedTech company</figcaption></figure>
      <figure className="qcard m-0"><div className="theme">Expert thinking</div><blockquote>It's like having our commercial leader and clinical expert, whenever I need them. I can think through the issues, not just look up information.</blockquote><figcaption><b>Thomas Daniels</b>Account Executive, Seno Medical</figcaption></figure>
      <figure className="qcard m-0"><div className="theme">Everyday adoption</div><blockquote>Conversia has become a regular part of how we work.</blockquote><figcaption><b>Alex Hamlow</b>Chief Revenue Officer, Seno Medical</figcaption></figure>
    </div>
  </div>
</section>
</>
  );
}

function WorksSection() {
  return (
<>
{/* PC §7 Works with · category track + LinkCard ×3 (site-profile §6b rule 3) */}
<section className="works" id="pc-works" data-c="PC §7 WorksWith · category track · LinkCard ×3">
  <div className="container">
    <div className="w-head">
      <h2>Works with</h2>
      <ol className="w-cats" aria-label="Capability categories"><li>Prepare</li><li>Practice</li><li aria-current="true">Perform</li><li className="sep" aria-hidden="true">|</li><li>Enable</li></ol>
      <p className="w-note">Private Chat &amp; Prompt Library is part of Perform.</p>
    </div>
    <div className="wcards"><a className="wcard" href="/prepare/pre-call-plan"><span className="w-rel">Prepare for a specific meeting</span><span className="w-name"><Icon name="clipboard-list" />Pre-Call Plan</span><span className="w-desc">Turns opportunity context into messages, questions, and next steps.</span></a><a className="wcard" href="/perform/customer-communications"><span className="w-rel">Draft the follow-up</span><span className="w-name"><Icon name="mail" />Customer Communications</span><span className="w-desc">Drafts tailored outreach and follow-up across email, text, and voicemail.</span></a><a className="wcard" href="/prepare/analyst"><span className="w-rel">Go deeper on complex information</span><span className="w-name"><Icon name="file-search" />Analyst</span><span className="w-desc">Turns complex clinical, economic, and commercial information into practical insights.</span></a></div>
  </div>
</section>
</>
  );
}

function ClosingSection() {
  return (
<>
{/* PC §8 Closing · CTABand brand */}
<section className="surface-brand cta" id="pc-get-started" data-c="PC §8 CTABand brand · one Button (demo)">
  <div className="container">
    <h2>Put trusted company guidance into everyday commercial work.</h2>
    <p>See how Conversia can make organizational knowledge, approved messaging, and proven workflows easier for your teams to access and apply.</p>
    <a className="btn lg" href="/contact?intent=demo&amp;source=private-chat-prompt-library&amp;section=closing">Request a Demo</a>
  </div>
</section>
</>
  );
}

export default function PrivateChatPromptLibrary() {
  return (
    <div className={styles.scope}>
      <HeroSection />
      <WhySection />
      <HowSection />
      <PromptsSection />
      <TrustSection />
      <ValueSection />
      <ProofSection />
      <WorksSection />
      <ClosingSection />
    </div>
  );
}
