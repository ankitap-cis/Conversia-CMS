"use client";

import Link from "next/link";
import { useState } from "react";
import Container from "@/components/ui/Container";
import styles from "./Resources.module.css";

const resourceCards = [
  {
    type: "Article",
    href: "/resources/forward-deployed-partner",
    meta: "July 30, 2026 · 7 min read",
    title: "Unsure Where to Start with AI? Start with a Forward-Deployed Partner",
    summary: "Most healthcare tech commercial teams have tried AI. Few have changed how the work gets done. Why deployment, not intelligence, is now the constraint.",
    author: "Jose Molina",
  },
  {
    type: "Article",
    href: "/resources/agentic-sales-marketing-medtech",
    meta: "April 27, 2026 · 4 min read",
    title: "AI-Enabled Sales & Marketing Can Fuel Growth and Speed in MedTech",
    summary: "From AI tools to agentic workflows: a five-step path, a worked example from clinical evidence to field execution, and why the human role stays critical.",
    author: "Jose Molina",
  },
  {
    type: "Perspective",
    href: "/resources/ai-experience-problem",
    meta: "April 2026 · 1 min read",
    title: "AI Is Not a Tooling Problem. It’s an Experience Problem.",
    summary: "Why reps don’t use generic copilots, and the two things leaders seeing impact do differently.",
    author: "Jose Molina",
  },
  {
    type: "Article",
    href: "/resources/annual-sales-meeting-seven-figure-bet",
    meta: "February 2, 2026 · 3 min read",
    title: "Your Annual Sales Meeting Is a Seven-Figure Bet",
    summary: "Why annual sales meeting impact fades by March, five evidence-based practices that make it stick, and a Monday-after checklist.",
    author: "Jose Molina",
  },
];

const filters = ["All", "Case studies", "Articles", "Perspectives"];
const filterTypes = { All: "all", "Case studies": "Case study", Articles: "Article", Perspectives: "Perspective" };

export default function Resources() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const selectedType = filterTypes[selectedFilter];
  const showCaseStudy = selectedType === "all" || selectedType === "Case study";

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Container>
          <p className="eyebrow">Resources</p>
          <h1>Insights for healthcare commercial teams.</h1>
          <p className={styles.summary}>How MedTech and life sciences teams are putting AI to work, from customer stories to practical articles.</p>
          <div className={styles.filters} role="group" aria-label="Filter resources">
            {filters.map((filter) => (
              <button key={filter} type="button" aria-pressed={selectedFilter === filter} onClick={() => setSelectedFilter(filter)}>
                {filter}
              </button>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.listing} aria-label="Resource library">
        <Container>
          {showCaseStudy ? (
            <Link className={styles.featured} data-type="Case study" href="/customers/seno-medical">
              <span className={styles.featuredBrand}>Seno Medical</span>
              <span className={styles.featuredContent}>
                <span className={styles.meta}><span className={styles.type}>Case study</span>Medical devices · Diagnostic breast imaging</span>
                <span className={styles.featuredTitle}>How Conversia is helping Seno Medical turn leadership expertise into repeatable field action</span>
                <span className={styles.featuredSummary}>Seno already had the clinical evidence, commercial strategy, and leadership expertise. See how that expertise is reaching every seller and every opportunity.</span>
                <span className="arrow">Read the story</span>
              </span>
            </Link>
          ) : null}

          <div className={styles.grid} id="blogs">
            {resourceCards.filter((card) => selectedType === "all" || card.type === selectedType).map((card) => (
              <Link key={card.href} className={styles.card} href={card.href}>
                <span className={styles.meta}><span className={styles.type}>{card.type}</span>{card.meta}</span>
                <span className={styles.cardTitle}>{card.title}</span>
                <span className={styles.cardSummary}>{card.summary}</span>
                <span className={styles.author}>{card.author}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className={`surface-brand cta ${styles.cta}`}>
        <Container>
          <h2>Have a workflow in mind?</h2>
          <p>Bring us one commercial priority. We will show where AI and your company intelligence could make the biggest difference.</p>
          <Link className="btn lg" href="/contact?intent=opportunity&source=resources&section=closing">Explore AI Opportunities</Link>
        </Container>
      </section>
    </main>
  );
}
