import Link from "next/link";
import { PortableText } from "next-sanity";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaSection from "@/components/HomePage/CtaSection";
import styles from "./CaseStudy.module.css";

const PDF_TEXT = { hero: "Download the PDF", closing: "Download the case study (PDF)" };

function QuoteGroup({ quotes, small = false }) {
  if (!quotes?.length) return null;
  return (
    <figure className={small ? `${styles.qGroup} ${styles.sm}` : styles.qGroup}>
      {quotes.map((quote, i) => <blockquote key={i}>“{quote}”</blockquote>)}
    </figure>
  );
}

// Bullet lists in case-study text are shown as highlighted boxes
const textComponents = {
  list: { bullet: ({ children }) => <ul className={styles.gaps}>{children}</ul> },
};

function TextSection({ data }) {
  return (
    <div className={`page-container ${styles.split}`}>
      <div>
        {data.eyebrow && <p className="eyebrow">{data.eyebrow}</p>}
        <h2>{data.title}</h2>
        {data.body?.length > 0 && <PortableText value={data.body} components={textComponents} />}
      </div>
      {data.quotes?.length > 0 && (
        <div className={styles.quotes}>
          <QuoteGroup quotes={data.quotes} />
        </div>
      )}
    </div>
  );
}

function MomentsSection({ data }) {
  return (
    <Container>
      <SectionHeading eyebrow={data.eyebrow} title={data.title} description={data.intro} />
      {data.moments?.length > 0 && (
        <div className={styles.moments}>
          {data.moments.map((m) => (
            <article key={m._key}>
              {m.when && <p className={styles.when}>{m.when}</p>}
              <h3>{m.icon && <Icon name={m.icon} aria-hidden="true" />}{m.title}</h3>
              {m.text && <p>{m.text}</p>}
              {m.quote && (
                <figure className={styles.qcard}>
                  <blockquote>“{m.quote}”</blockquote>
                </figure>
              )}
            </article>
          ))}
        </div>
      )}
    </Container>
  );
}

function ResultsSection({ data }) {
  return (
    <Container>
      <SectionHeading centered eyebrow={data.eyebrow} title={data.title} description={data.intro} />
      {data.featuredQuote && (
        <figure className={styles.feat}>
          <blockquote>“{data.featuredQuote}”</blockquote>
        </figure>
      )}
      {data.columns?.length > 0 && (
        <div className={`grid-3 ${styles.res}`}>
          {data.columns.map((col) => (
            <div key={col._key}>
              <h3>{col.title}</h3>
              {col.text && <p>{col.text}</p>}
              {col.quoteBoxes?.map((box) => <QuoteGroup key={box._key} quotes={box.quotes} small />)}
            </div>
          ))}
        </div>
      )}
    </Container>
  );
}

function ClosingSection({ data, pdf }) {
  return (
    <Container className={styles.narrow}>
      {data.eyebrow && <p className="eyebrow">{data.eyebrow}</p>}
      {data.statement && <p className={styles.big}>{data.statement}</p>}
      {data.shift && <p className={styles.shift}>{data.shift}</p>}
      {(data.contributors?.length > 0 || data.note) && (
        <div className={styles.contrib}>
          {data.contributorsLabel && <p className={styles.contribLabel}>{data.contributorsLabel}</p>}
          {data.contributors?.length > 0 && (
            <ul>
              {data.contributors.map((c) => (
                <li key={c._key}>
                  <b>{c.name}</b>
                  {c.role}
                </li>
              ))}
            </ul>
          )}
          {data.note && <p className={styles.perm}>{data.note}</p>}
        </div>
      )}
      {data.showPdfLink && pdf && (
        <a className={`arrow ${styles.pdfLink}`} href={pdf} target="_blank" rel="noopener noreferrer">{PDF_TEXT.closing}</a>
      )}
    </Container>
  );
}

const sectionComponents = {
  caseStudyTextSection: TextSection,
  caseStudyMomentsSection: MomentsSection,
  caseStudyResultsSection: ResultsSection,
  caseStudyClosingSection: ClosingSection,
};

export default function CaseStudy({ caseStudy }) {
  const page = caseStudy.page ?? {};
  const { eyebrow, intro, heroButton, logo, facts = [], pdf, sections = [], cta } = page;

  return (
    <main className={styles.page}>
      <section className={`hero ${styles.hero}`}>
        <Container>
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1>{caseStudy.headline || caseStudy.title}</h1>
            {intro && <p className="hero-lead">{intro}</p>}
            {(heroButton?.text || pdf) && (
              <div className="actions">
                {heroButton?.text && heroButton.href && <Link className="btn lg" href={heroButton.href}>{heroButton.text}</Link>}
                {pdf && <a className="arrow" href={pdf} target="_blank" rel="noopener noreferrer">{PDF_TEXT.hero}</a>}
              </div>
            )}
          </div>
          {(logo?.url || facts?.length > 0) && (
            <div className="hero-visual">
              <div className={styles.panel}>
                {logo?.url && (
                  <div className={styles.logo}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo from the Sanity CDN */}
                    <img src={logo.url} alt={caseStudy.customerName || ""} width={logo.width} height={logo.height} />
                  </div>
                )}
                {facts?.length > 0 && (
                  <dl>
                    {facts.map((fact) => (
                      <div key={fact._key}>
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          )}
        </Container>
      </section>

      {sections?.map((section, index) => {
        const Component = sectionComponents[section._type];
        if (!Component) return null;
        // Backgrounds alternate, starting with the tinted one
        return (
          <section key={section._key} className={`${index % 2 === 0 ? "surface-subtle " : ""}${styles.sec}`}>
            <Component data={section} pdf={pdf} />
          </section>
        );
      })}

      {cta?.title && <CtaSection data={cta} />}
    </main>
  );
}
