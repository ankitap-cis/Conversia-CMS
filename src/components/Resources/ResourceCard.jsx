import Link from "next/link";
import { formatResourceDate, resourceHref, resourceTypeTitle } from "../../../sanity/lib/resourceTypes";
import styles from "./Resources.module.css";

// "July 30, 2026 · 7 min read" for articles, the industry line for case studies
export function resourceMeta(resource) {
  if (resource.resourceType === "caseStudy") return resource.industry;
  return [
    formatResourceDate(resource.publishedAt, resource.datePrecision),
    resource.readingTime ? `${resource.readingTime} min read` : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

export default function ResourceCard({ resource }) {
  return (
    <Link className={styles.card} href={resourceHref(resource)}>
      <span className={styles.meta}>
        <span className={styles.type}>{resourceTypeTitle(resource.resourceType)}</span>
        {resourceMeta(resource)}
      </span>
      <span className={styles.cardTitle}>{resource.title}</span>
      {resource.summary && <span className={styles.cardSummary}>{resource.summary}</span>}
      {resource.author && <span className={styles.author}>{resource.author}</span>}
    </Link>
  );
}
