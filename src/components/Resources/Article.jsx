import Link from "next/link";
import Container from "@/components/ui/Container";
import CtaSection from "@/components/HomePage/CtaSection";
import { formatResourceDate, resourceTypeTitle } from "../../../sanity/lib/resourceTypes";
import ArticleBody, { Figure } from "./ArticleBody";
import ResourceCard from "./ResourceCard";
import styles from "./Article.module.css";

const initials = (name = "") =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function Avatar({ author, size }) {
  return (
    <span className={styles.avatar} style={{ width: size, height: size, fontSize: size / 2.6 }} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- small avatar, Sanity CDN already resizes */}
      {author.photo ? <img src={`${author.photo}?w=${size * 2}&h=${size * 2}&fit=crop`} alt="" /> : initials(author.name)}
    </span>
  );
}

// Adds lead-source tracking to the CTA link, e.g. ...&source=resources-<slug>&section=closing
function withSource(href, slug) {
  if (!href?.startsWith("/")) return href;
  const [path, query = ""] = href.split("?");
  const params = new URLSearchParams(query);
  if (!params.has("source")) params.set("source", `resources-${slug}`);
  if (!params.has("section")) params.set("section", "closing");
  return `${path}?${params.toString()}`;
}

export default function Article({ article, latest = [], cta }) {
  const { author } = article;
  const related = article.related?.filter(Boolean).length ? article.related.filter(Boolean) : latest;
  const meta = [
    article.topic,
    formatResourceDate(article.publishedAt, article.datePrecision),
    article.readingTime ? `${article.readingTime} min read` : null,
  ].filter(Boolean);

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Container className={styles.narrow}>
          <Link className={styles.back} href="/resources">Resources</Link>
          <p className={styles.meta}>
            <span className={styles.type}>{resourceTypeTitle(article.resourceType)}</span>
            {meta.join(" · ")}
          </p>
          <h1>{article.headline || article.title}</h1>
          {author?.name && (
            <p className={styles.byline}>
              <Avatar author={author} size={40} />
              <span>
                By <b>{author.name}</b>
                {author.role && `, ${author.role}`}
              </span>
            </p>
          )}
          <Figure value={article.coverImage} className={styles.cover} priority />
        </Container>
      </section>

      <section className={styles.body}>
        <Container className={styles.narrow}>
          <ArticleBody value={article.body} />

          {article.sources?.length > 0 && (
            <div className={styles.sources}>
              <h2>Sources</h2>
              <ul>
                {article.sources.map((source) => (
                  <li key={source._key}>
                    {source.url ? (
                      <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a>
                    ) : (
                      source.label
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {article.originalSource?.url && (
            <p className={styles.original}>
              Originally published on{" "}
              <a href={article.originalSource.url} target="_blank" rel="noopener noreferrer">
                {article.originalSource.platform || "LinkedIn"}
              </a>
              .
            </p>
          )}

          {author?.name && (
            <div className={styles.authorBox}>
              <Avatar author={author} size={72} />
              <div>
                <b>{author.name}</b>
                {author.bio && <span>{author.bio}</span>}
                {author.link?.text && author.link.href && (
                  <Link className="arrow" href={author.link.href}>{author.link.text}</Link>
                )}
              </div>
            </div>
          )}
        </Container>
      </section>

      {related.length > 0 && (
        <section className={`surface-subtle ${styles.related}`}>
          <Container>
            <h2>Keep reading</h2>
            <div className={styles.relatedGrid}>
              {related.map((resource) => <ResourceCard key={resource._id} resource={resource} />)}
            </div>
          </Container>
        </section>
      )}

      {cta?.title && (
        <CtaSection
          data={{ ...cta, button: cta.button && { ...cta.button, href: withSource(cta.button.href, article.slug) } }}
        />
      )}
    </main>
  );
}
