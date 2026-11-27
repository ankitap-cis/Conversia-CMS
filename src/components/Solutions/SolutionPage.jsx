import Link from "next/link";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./SolutionPage.module.css";

export default function SolutionPage({ page }) {
  const journeyId = page.journeyId ?? `${page.slug}-journey`;
  return (
    <div className={styles.scope}>
      <section className="hero cap-hero">
        <Container>
          <div>
            <div className="cap-lockup"><IconBadge><Icon name={page.icon} /></IconBadge><p className="cap-name">{page.title}</p></div>
            <h1>{page.heroTitle}</h1>
            <p className="hero-lead">{page.heroDescription}</p>
            <p className="pull">{page.heroOutcome}</p>
            <div className="actions"><Link className="btn lg" href={`/contact?intent=opportunity&source=${page.slug}&section=hero`}>Explore AI Opportunities</Link><Link className="arrow" href={`#${journeyId}`}>See how it works</Link></div>
          </div>
          <div className={styles.scale} role="img" aria-label={page.diagramLabel}>
            <div><p>{page.sourcesTitle}</p><ul>{page.sources.map((item) => <li key={item.label}><Icon name={item.icon} />{item.label}</li>)}</ul></div>
            <Icon name="arrow-down" aria-hidden="true" />
            <div className={styles.intelligence}><p><Icon name="layers" />Your company intelligence</p><ul>{["Strategy", "Approved Content", "Customer Insights", "Expert Know-how", "Proven Practices"].map((item) => <li key={item}>{item}</li>)}</ul></div>
            <Icon name="arrow-down" aria-hidden="true" />
            <div><p>{page.outputsTitle}</p><ul>{page.outputs.map((item) => <li key={item.label}><Icon name={item.icon} />{item.label}</li>)}</ul></div>
          </div>
        </Container>
      </section>

      <section className="surface-subtle">
        <Container>
          <SectionHeading eyebrow={page.gapEyebrow} title={page.gapTitle} description={page.gapDescription} />
          <div className={styles.gap} role="img" aria-label={page.gapLabel}>
            <div><p>{page.gapLeftTitle}</p><ul>{page.gapLeft.map((item) => <li key={item}>{item}</li>)}</ul>{page.gapLeftNote ? <p className={styles.gapNote}>{page.gapLeftNote}</p> : null}</div>
            <div><b>{page.gapTitleLabel}</b><span>{page.gapBridge}</span></div>
            <div><p>{page.gapRightTitle}</p><ul>{page.gapRight.map((item) => <li key={item}>{item}</li>)}</ul>{page.gapRightNote ? <p className={styles.gapNote}>{page.gapRightNote}</p> : null}</div>
          </div>
          <p className="strip-l mt-10">When it matters</p>
          <div className="grid-3">{page.moments.map((moment) => <div className="icard-v warm" key={moment.title}><IconBadge tone="rust"><Icon name={moment.icon} /></IconBadge><h3>{moment.title}</h3><p>{moment.description}</p></div>)}</div>
          <p className="mt-8 text-sm font-bold text-brand-purple">{page.gapAction} <Link className="arrow ml-1" href={`#${journeyId}`}>See how it works</Link></p>
        </Container>
      </section>

      <section>
        <Container>
          <SectionHeading eyebrow={page.approachEyebrow ?? "From expertise to everyday execution"} title={page.approachTitle} description={page.approachDescription} />
          <div className={styles.approach}><div><IconBadge><Icon name="filter" /></IconBadge><h3>Capture what works</h3><p>{page.capture}</p></div><div><IconBadge tone="rust"><Icon name="layers" /></IconBadge><h3>Make it the standard</h3><p>{page.standard}</p></div></div>
          <div className="after-action mt-8"><Link className="arrow" href={`#${journeyId}`}>Then put it to work, below</Link></div>
        </Container>
      </section>

        <section className="surface-subtle" id={journeyId}>
        <Container>
          <SectionHeading eyebrow="Put it to work" title={page.journeyTitle} description={page.journeyDescription} />
        <ol className={styles.journey}>{page.journey.map((stage, index) => <li key={stage.title} style={{ "--stage-color": page.colors[index] }}><header><span>{index + 1}</span><div><h3>{stage.title}</h3><p>{stage.value}</p></div></header><div>{stage.capabilities.map((capability) => <Link href={capability.href} key={capability.name}><Icon name={capability.icon} /><b>{capability.name}</b><span>{capability.description}</span></Link>)}</div></li>)}</ol>
          <div className={styles.foundation}><p><Icon name="layers" />Powered by your company intelligence</p><ul>{["Strategy", "Approved Content", "Customer Insights", "Expert Know-how", "Proven Practices"].map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div className="after-action mt-6"><Link className="arrow" href="/platform">Explore the Platform</Link></div>
        </Container>
      </section>

      <section>
        <Container>
          <SectionHeading eyebrow="The business value" title={page.outcomesTitle} description={page.outcomesDescription} />
          <div className="pillars">{page.outcomes.map((outcome) => <div className="pillar" key={outcome.title}><IconBadge><Icon name={outcome.icon} /></IconBadge><h3>{outcome.title}</h3><p className="def">{outcome.description}</p><ul className="checks">{outcome.points.map((point) => <li key={point}>{point}</li>)}</ul></div>)}</div>
        </Container>
      </section>

      <section className="surface-brand cta"><Container><h2>{page.closingTitle}</h2><p>{page.closingDescription}</p><Link className="btn lg" href={`/contact?intent=opportunity&source=${page.slug}&section=closing`}>Explore AI Opportunities</Link></Container></section>
    </div>
  );
}
