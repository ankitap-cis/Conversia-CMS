"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/Icon";
import styles from "./Home.module.css";

export default function PlatformTabs({ tabs, labels }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState(0);

  const panel = tabs[activeIndex] ?? tabs[0];
  const capabilities = panel?.capabilities ?? [];
  const item = capabilities[selected] ?? capabilities[0];
  if (!panel) return null;

  const changeTab = (index) => {
    setActiveIndex(index);
    setSelected(0);
  };

  const handleTabKeyDown = (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    let nextIndex = activeIndex;
    if (event.key === "ArrowRight") nextIndex = (activeIndex + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (activeIndex - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;

    changeTab(nextIndex);
    document.getElementById(`home-tab-${tabs[nextIndex]._key}`)?.focus();
  };

  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label="Platform categories" onKeyDown={handleTabKeyDown}>
        {tabs.map((tab, index) => (
          <button
            key={tab._key}
            type="button"
            role="tab"
            id={`home-tab-${tab._key}`}
            aria-controls="home-platform-panel"
            aria-selected={activeIndex === index}
            tabIndex={activeIndex === index ? 0 : -1}
            className={activeIndex === index ? styles.tabActive : styles.tab}
            onClick={() => changeTab(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        className={styles.platformPanel}
        id="home-platform-panel"
        role="tabpanel"
        aria-labelledby={`home-tab-${panel._key}`}
      >
        <div>
          {panel.title && <h3>{panel.title}</h3>}
          {labels.hint && <p className={styles.vhint}>{labels.hint}</p>}
          <div className={styles.capabilityList}>
            {capabilities.map((cap, index) => (
              <button
                type="button"
                key={cap._key}
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
                className={selected === index ? styles.capabilityActive : styles.capability}
              >
                <Icon name={cap.icon} />
                <span><b>{cap.title}</b>{cap.summary && <small>{cap.summary}</small>}</span>
              </button>
            ))}
          </div>
        </div>

        {item && (
          <div className={styles.preview}>
            {item.moment && (
              <div className={styles.previewInput}>
                <span><Icon name="user-round" /></span>
                <div><small>{labels.momentLabel}</small><p>{item.moment}</p></div>
              </div>
            )}
            {labels.contextText && (
              <div className={styles.previewContext}>
                <Icon name="layers" /><b>{labels.contextLabel}</b> {labels.contextText}
              </div>
            )}
            <div className={styles.previewOutput}>
              <b><Icon name={item.icon} />{item.title}</b>
              {item.outputs?.length > 0 && (
                <dl>
                  {item.outputs.map((row) => (
                    <div key={row._key}><dt>{row.label}</dt><dd>{row.text}</dd></div>
                  ))}
                </dl>
              )}
              {item.href && (
                <Link className={styles.previewLink} href={item.href}>
                  {labels.exploreLabel} {item.title} <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
