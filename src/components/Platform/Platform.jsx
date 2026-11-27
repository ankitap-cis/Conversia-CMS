import Link from "next/link";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import IconBadge from "@/components/ui/IconBadge";
import ButtonLink from "@/components/ui/ButtonLink";
import styles from "./Platform.module.css";

function HeroSection() {
  return (
<>
{/* PL §1 Hero · Hero split + Diagram D1 foundation-stack (revised, PL4) */}
<section className="hero" id="pl-top" data-c="PL §1 Hero split · Diagram D1 foundation-stack (PL4)">
  <Container>
    <div>
      <div className="eyebrow">Conversia AI Platform</div>
      <h1 className="mt-4">Make great commercial execution repeatable.</h1>
      <p className="hero-lead">Conversia combines your company intelligence with practical AI workflows built for healthcare commercial teams, so people prepare smarter, practice what matters, and perform with greater consistency.</p>
      <div className="actions mt-8">
        <ButtonLink size="large" href="/contact?intent=demo&source=platform&section=hero">Request a Demo</ButtonLink>
        <a className="arrow" href="/pl-capabilities">Explore the Capabilities</a>
      </div>
    </div>
    <div className="hero-visual pb-0">
      <figure className="d1" role="img" aria-label="The Conversia AI Platform. Your company intelligence (strategy, approved content, customer insights, expert know-how, and proven practices) is the foundation. On it rest three areas of commercial work: Prepare, Practice, and Perform, plus Enable for marketing, training, and enablement teams.">
        <div className="d1-row">
          <div className="d1-card"><p className="d1-cat">Prepare</p><ul><li>Research accounts</li><li className="d1-x">Plan the meeting</li><li className="d1-x">Understand the evidence</li></ul></div>
          <div className="d1-card"><p className="d1-cat">Practice</p><ul><li>Rehearse customer scenarios</li><li className="d1-x">Get immediate coaching</li></ul></div>
          <div className="d1-card"><p className="d1-cat">Perform</p><ul><li>Get company-grounded answers</li><li className="d1-x">Tailor customer communications</li></ul></div>
        </div>
        <div className="d1-en"><p className="d1-cat">Enable</p><p className="d1-en-t">Draft presentations, talk tracks, and training</p><span className="d1-tag"><Icon name="users" />For marketing, training, and enablement teams</span></div>
        <div className="d1-up" aria-hidden="true"><span></span><span></span><span></span></div>
        <div className="foundation d1-base">
          <div className="f-label"><Icon name="layers" />Your company intelligence</div>
          <ul><li>Strategy</li><li>Approved Content</li><li>Customer Insights</li><li>Expert Know-how</li><li>Proven Practices</li></ul>
        </div>
      </figure>
    </div>
  </Container>
</section>
</>
  );
}

function CapabilitiesSection() {
  return (
<>
{/* PL §2 Capabilities · SectionHeader + LifecycleMap (four groups, no loop) + FoundationBar with link (PL1, PL5) */}
<section className="surface-subtle" id="pl-capabilities" data-c="PL §2 SectionHeader · LifecycleMap (Prepare · Practice · Perform | Enable, no loop) · FoundationBar + ArrowLink → CIS">
  <Container wide>
    <SectionHeading
      eyebrow="In the flow of commercial work"
      title="One foundation. Different workflows for the moments that matter."
      description="The same company intelligence supports different teams, decisions, and customer situations."
    />
    <div className="lm">
      <div className="lm-g lm-prep">
        <p className="lm-pill">Prepare</p><p className="lm-d">Know what matters before the interaction.</p>
        <div className="lm-items">
          <Link className="lm-i" href="/prepare/pre-call-plan"><IconBadge><Icon name="clipboard-list" /></IconBadge><h3>Pre-Call Plan</h3><p>Turn customer and opportunity context into a focused plan for the next interaction.</p></Link>
          <Link className="lm-i" href="/prepare/conversational-learning"><IconBadge><Icon name="graduation-cap" /></IconBadge><h3>Conversational Learning</h3><p>Build and reinforce critical product, clinical, messaging, and commercial knowledge.</p></Link>
          <Link className="lm-i" href="/prepare/field-intelligence"><IconBadge><Icon name="radar" /></IconBadge><h3>Field Intelligence</h3><p>Surface relevant account, stakeholder, and market signals.</p></Link>
          <Link className="lm-i" href="/prepare/analyst"><IconBadge><Icon name="file-search" /></IconBadge><h3>Analyst</h3><p>Turn complex clinical, economic, product, and customer information into practical insight.</p></Link>
        </div>
      </div>
      <div className="lm-g">
        <p className="lm-pill">Practice</p><p className="lm-d">Build confidence before it counts.</p>
        <div className="lm-items">
          <Link className="lm-i" href="/practice/role-play-coaching"><IconBadge><Icon name="messages-square" /></IconBadge><h3>Role Play &amp; Coaching</h3><p>Rehearse realistic customer situations and receive immediate feedback against company-defined standards.</p></Link>
        </div>
      </div>
      <div className="lm-g">
        <p className="lm-pill">Perform</p><p className="lm-d">Put company intelligence to work.</p>
        <div className="lm-items">
          <Link className="lm-i" href="/perform/private-chat-prompt-library"><IconBadge><Icon name="message-circle" /></IconBadge><h3>Private Chat &amp; Prompt Library</h3><p>Access company-grounded answers and repeat proven commercial workflows without rebuilding the context each time.</p></Link>
          <Link className="lm-i" href="/perform/customer-communications"><IconBadge><Icon name="mail" /></IconBadge><h3>Customer Communications</h3><p>Turn customer, opportunity, and company context into more relevant outreach and follow-through.</p></Link>
        </div>
      </div>
      <div className="lm-g lm-en">
        <p className="lm-pill">Enable</p><p className="lm-d">Equip the field with approved content.</p>
        <span className="aud-tag"><Icon name="users" />For marketing, training, and enablement teams</span>
        <div className="lm-items">
          <Link className="lm-i" href="/enable/content-creator"><IconBadge><Icon name="pen-line" /></IconBadge><h3>Content Creator</h3><p>Turn approved company intelligence into presentations, talk tracks, FAQs, training, and other commercial content.</p></Link>
        </div>
      </div>
    </div>
    <div className="foundation">
      <div className="f-label"><Icon name="layers" />Powered by your Company Intelligence</div>
      <ul><li>Strategy</li><li>Approved Content</li><li>Customer Insights</li><li>Expert Know-how</li><li>Proven Practices</li></ul>
      <Link className="arrow f-link" href="/platform/company-intelligence-system">Explore the Company Intelligence System</Link>
    </div>
  </Container>
</section>
</>
  );
}

function AdoptionSection() {
  return (
<>
{/* PL §3 Adoption and trust · SectionHeader + InfoCard icon ×4 + MediaFrame devices (PL11) + TrustList band */}
<section id="pl-adoption" data-c="PL §3 SectionHeader · InfoCard icon ×4 · MediaFrame devices (only product view) · TrustList band">
  <Container>
    <SectionHeading
      eyebrow="Practical AI for healthcare commercial teams"
      title="Powerful enough for complex work. Simple enough to use every day."
      description="AI creates value only when people trust it, understand it, and incorporate it into the way they work. Conversia is designed around that reality."
    />
    <div className="pl-adopt">
      <div className="pl-cards">
        <div className="icard-v"><IconBadge><Icon name="mouse-pointer-click" /></IconBadge><h3>Simple for field teams</h3><p>A guided experience without model selection, plugin decisions, or prompt-engineering requirements for common workflows.</p></div>
        <div className="icard-v"><IconBadge><Icon name="smartphone" /></IconBadge><h3>Accessible where work happens</h3><p>Use Conversia across web, tablet, and mobile, whether preparing at a desk or closer to the customer interaction.</p></div>
        <div className="icard-v"><IconBadge><Icon name="layers" /></IconBadge><h3>Grounded in company guidance</h3><p>Workflows can incorporate approved content, messaging, indications for use, company standards, and defined guardrails.</p></div>
        <div className="icard-v"><IconBadge><Icon name="handshake" /></IconBadge><h3>Supported implementation</h3><p>Conversia combines the platform with hands-on commercial and AI enablement expertise to configure workflows, support adoption, and improve how the platform is used over time.</p><Link className="arrow" href="/services#platform-services">Explore Platform Services</Link></div>
      </div>
      <figure className="devices" role="img" aria-label="Conversia on a laptop and a phone. The laptop shows the Conversia home screen with its capabilities. The phone shows a Private Chat answer on how to respond when a clinician fears a missed cancer, grounded in approved product messaging.">
        <div className="dv-laptop">
          <div className="dv-screen"><img className="dv-shot" src="/platform-laptop.jpg" width="1400" height="991" alt="" decoding="async" /></div>
          <div className="dv-base" aria-hidden="true"></div>
        </div>
        <div className="phone dv-phone"><img className="dv-shot" src="/platform-phone.jpg" width="600" height="888" alt="" decoding="async" /></div>
        <div className="mock-src solo dv-src"><b><Icon name="layers" />Grounded in</b><span>Approved messaging</span><span>Clinical evidence</span><span>Objection guidance</span></div>
      </figure>
    </div>
    <div className="why-trust">
      <p className="strip-l">Private and managed</p>
      <ul className="trust-band" aria-label="Private and managed">
        <li><IconBadge tone="neutral" className="tb-ic"><Icon name="cloud" /></IconBadge>AWS-hosted</li>
        <li><IconBadge tone="neutral" className="tb-ic"><Icon name="key-round" /></IconBadge>Controlled access</li>
        <li><IconBadge tone="neutral" className="tb-ic"><Icon name="boxes" /></IconBadge>Customer data isolated by organization</li>
        <li><IconBadge tone="neutral" className="tb-ic"><Icon name="lock" /></IconBadge>Encryption protections</li>
        <li><IconBadge tone="neutral" className="tb-ic"><Icon name="shield-check" /></IconBadge>Customer content is not used to train public models</li>
      </ul>
    </div>
  </Container>
</section>
</>
  );
}

function OutcomesSection() {
  return (
<>
{/* PL §4 Outcomes and proof · OutcomePillar ×3 + ProofBand ×3 (Q23, Q15, Q06) */}
<section className="surface-subtle" id="pl-outcomes" data-c="PL §4 SectionHeader centered · OutcomePillar ×3">
  <Container>
    <SectionHeading
      eyebrow="From AI capability to commercial capacity"
      title="Help more people execute strong commercial practices more consistently."
      description="Conversia is designed to support three broad business outcomes."
      centered
    />
    <div className="pillars">
      <div className="pillar"><IconBadge><Icon name="trophy" /></IconBadge><h3>Win More</h3><p className="def">Strengthen the execution factors behind customer engagement.</p>
        <ul className="checks"><li>More strategic preparation</li><li>Clearer, more consistent messaging</li><li>Stronger discovery and opportunity execution</li><li>Better customer follow-through</li></ul></div>
      <div className="pillar"><IconBadge><Icon name="trending-up" /></IconBadge><h3>Ramp Faster</h3><p className="def">Help people become confident and ready to perform.</p>
        <ul className="checks"><li>Reinforce product, evidence, and messaging knowledge</li><li>Practice critical conversations</li><li>Identify readiness and development gaps</li><li>Support launches and changing commercial strategies</li></ul></div>
      <div className="pillar"><IconBadge><Icon name="expand" /></IconBadge><h3>Scale Smarter</h3><p className="def">Extend expertise and support without proportionally increasing management burden.</p>
        <ul className="checks"><li>Reduce repetitive searching and preparation</li><li>Make expert knowledge easier to access</li><li>Extend coaching and guidance across more people</li><li>Standardize proven workflows</li><li>Free capacity for higher-value commercial work</li></ul></div>
    </div>
  </Container>
</section>
</>
  );
}

function StartSection() {
  return (
<>
{/* PL §5 Getting started · LinkCard icon ×2 (PL6) */}
<section className="section-compact" id="pl-start" data-c="PL §5 SectionHeader · LinkCard icon ×2 (Pricing, Platform Services)">
  <Container>
    <SectionHeading
      eyebrow="Getting started"
      title="Choose a plan. Get hands-on help to launch."
    />
    <div className="grid-2 pl-start">
      <Link className="lcard" href="/pricing"><IconBadge><Icon name="layout-list" /></IconBadge><h3>Compare plans</h3><p>Start focused with Role Play &amp; Coaching, or bring all eight capabilities across the commercial workflow.</p></Link>
      <Link className="lcard" href="/services#platform-services"><IconBadge><Icon name="settings-2" /></IconBadge><h3>Implementation and enablement</h3><p>Platform Services set up your company intelligence, launch priority workflows, and keep adoption improving. Scoped and priced separately.</p></Link>
    </div>
  </Container>
</section>
</>
  );
}

function ClosingSection() {
  return (
<>
{/* PL §6 Closing · CTABand brand · one Button (demo) */}
<section className="surface-brand cta" id="pl-get-started" data-c="PL §6 CTABand brand · one Button (demo)">
  <Container>
    <h2>Put your company intelligence into the flow of commercial work.</h2>
    <p>See how Conversia can help your teams prepare, practice, perform, and improve with company-specific AI built around the way your organization works.</p>
    <ButtonLink size="large" variant="inverse" href="/contact?intent=demo&source=platform&section=closing">Request a Demo</ButtonLink>
  </Container>
</section>
</>
  );
}

export default function Platform() {
  return (
    <div className={styles.scope}>
      <HeroSection />
      <CapabilitiesSection />
      <AdoptionSection />
      <OutcomesSection />
      <StartSection />
      <ClosingSection />
    </div>
  );
}

