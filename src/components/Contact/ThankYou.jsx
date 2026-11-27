'use client';

import Link from "next/link";
import { useEffect, useState } from "react";
import Container from "@/components/ui/Container";
import styles from "./ThankYou.module.css";

export default function ThankYou() {
  const [visitor, setVisitor] = useState({ name: "", email: "" });

  useEffect(() => {
    try {
      const data = JSON.parse(sessionStorage.getItem("cv-ty") || "{}");
      setVisitor({ name: [data.firstName, data.lastName].filter(Boolean).join(" "), email: data.email || "" });
    } catch {}
  }, []);

  return (
    <>
      <section className={styles.hero}>
        <Container>
          <h1>Thanks. Your request is in.</h1>
          <p>{visitor.name ? `Thanks, ${visitor.name}. ` : ""}Book a 30-minute conversation now, or we’ll reach out within two business days.</p>
        </Container>
      </section>
      <section className="surface-subtle">
        <Container>
          <div className={styles.grid}>
            <div>
              <div className={styles.heading}><h2>Pick a time that works for you</h2><p>Choose a 30-minute slot. You’ll get a calendar invite right away.</p></div>
              <div className={styles.booking} role="img" aria-label="HubSpot meetings booking calendar placeholder">
                <b>HubSpot meetings booking calendar</b>
                <p>The live site shows the 30-minute booking calendar here, prefilled with {visitor.email || "the visitor’s name and email"}.</p>
                <a className="arrow" href="https://meetings-na2.hubspot.com/jose-molina/conversia-conversation" target="_blank" rel="noopener noreferrer">Open the booking page</a>
                <div className={styles.slots} aria-hidden="true"><span>Tue 10:00</span><span>Tue 2:30</span><span>Wed 11:00</span><span>Wed 3:00</span><span>Thu 9:30</span><span>Thu 1:00</span></div>
              </div>
            </div>
            <div>
              <h3>What happens next</h3>
              <ol className={styles.steps}><li><span>01</span><div><h4>Book a time, or watch your inbox</h4><p>Pick a slot now. If you don’t, we’ll email you within two business days.</p></div></li><li><span>02</span><div><h4>We prepare</h4><p>We review your note so the conversation starts with your priority.</p></div></li><li><span>03</span><div><h4>We talk for 30 minutes</h4><p>A confidential, technology-agnostic conversation that ends with a clear next step.</p></div></li></ol>
              <div className={styles.links}><b>While you wait</b><Link className="arrow" href="/platform">Explore the Platform</Link><Link className="arrow" href="/services">Explore Services</Link></div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
