import CtaSection from "@/components/HomePage/CtaSection";
import ResourceLibrary from "./ResourceLibrary";
import styles from "./Resources.module.css";

export default function Resources({ page, resources }) {
  const { eyebrow, title, summary, featured, featuredLinkText, cta } = page ?? {};
  // The featured resource gets the big card, so leave it out of the grid
  const listed = resources.filter((resource) => resource._id !== featured?._id);

  return (
    <main className={styles.page}>
      <ResourceLibrary
        intro={
          <>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h1>{title}</h1>}
            {summary && <p className={styles.summary}>{summary}</p>}
          </>
        }
        featured={featured}
        featuredLinkText={featuredLinkText || "Read the story"}
        resources={listed}
      />

      {cta?.title && <CtaSection data={cta} className={styles.cta} />}
    </main>
  );
}
