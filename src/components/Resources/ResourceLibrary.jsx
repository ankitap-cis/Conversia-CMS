"use client";

import Link from "next/link";
import { useState } from "react";
import Container from "@/components/ui/Container";
import { RESOURCE_TYPES, resourceHref, resourceTypeTitle } from "../../../sanity/lib/resourceTypes";
import ResourceCard, { resourceMeta } from "./ResourceCard";
import styles from "./Resources.module.css";

const ALL = "all";

export default function ResourceLibrary({ intro, featured, featuredLinkText, resources }) {
  const [selected, setSelected] = useState(ALL);

  // Only offer filters for types that actually have content
  const presentTypes = new Set([featured, ...resources].filter(Boolean).map((r) => r.resourceType));
  const filters = [
    { value: ALL, label: "All" },
    ...RESOURCE_TYPES.filter((t) => presentTypes.has(t.value)).map((t) => ({ value: t.value, label: t.plural })),
  ];

  const matches = (resource) => selected === ALL || resource.resourceType === selected;
  const showFeatured = featured?.slug && matches(featured);
  const visible = resources.filter(matches);

  return (
    <>
      <section className={styles.hero}>
        <Container>
          {intro}
          {filters.length > 2 && (
            <div className={styles.filters} role="group" aria-label="Filter resources">
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={selected === filter.value}
                  onClick={() => setSelected(filter.value)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className={styles.listing} aria-label="Resource library">
        <Container>
          {showFeatured && (
            <Link className={styles.featured} data-type={featured.resourceType} href={resourceHref(featured)}>
              <span className={styles.featuredBrand}>
                {featured.customerName || resourceTypeTitle(featured.resourceType)}
              </span>
              <span className={styles.featuredContent}>
                <span className={styles.meta}>
                  <span className={styles.type}>{resourceTypeTitle(featured.resourceType)}</span>
                  {resourceMeta(featured)}
                </span>
                <span className={styles.featuredTitle}>{featured.title}</span>
                {featured.summary && <span className={styles.featuredSummary}>{featured.summary}</span>}
                <span className="arrow">{featuredLinkText}</span>
              </span>
            </Link>
          )}

          {visible.length > 0 && (
            <div className={styles.grid} id="blogs">
              {visible.map((resource) => (
                <ResourceCard key={resource._id} resource={resource} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
