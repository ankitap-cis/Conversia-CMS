import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import styles from "./Home.module.css";

export default function HeroSection({ data }) {
  if (!data) return null;
  const {
    eyebrow,
    heading,
    benefits = [],
    primaryButton,
    secondaryButton,
    heroImageUrl,
    imageAlt,
    preCallCard,
    industries,
  } = data;
  const hasGrounding = preCallCard?.groundingLabel || preCallCard?.groundingSources;

  return (
    <section className="hero">
      <Container>
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{heading}</h1>

          {benefits?.length > 0 && (
            <ul className={styles.heroList}>
              {benefits.map((benefit) => (
                <li key={benefit._key}>
                  <span>✓</span>
                  <p>
                    {benefit.title && <strong>{benefit.title}:</strong>} {benefit.description}
                  </p>
                </li>
              ))}
            </ul>
          )}

          {(primaryButton?.text || secondaryButton?.text) && (
            <div className="actions mt-8">
              {primaryButton?.text && primaryButton.link && (
                <Link className="btn lg" href={primaryButton.link}>{primaryButton.text}</Link>
              )}
              {secondaryButton?.text && secondaryButton.link && (
                <Link className="arrow" href={secondaryButton.link}>{secondaryButton.text}</Link>
              )}
            </div>
          )}
        </div>

        <div className={styles.heroVisual}>
          {/* The image and the card are one visual; imageAlt describes both. */}
          <div className={styles.floating} role="img" aria-label={imageAlt || undefined}>
            {heroImageUrl && (
              <Image src={heroImageUrl} alt="" fill priority sizes="(max-width: 1024px) 100vw, 620px" />
            )}
            {preCallCard && (
              <div className={styles.preCallCard} aria-hidden="true">
                {preCallCard.title && <b>{preCallCard.title}</b>}
                {preCallCard.items?.length > 0 && (
                  <dl>
                    {preCallCard.items.map((item) => (
                      <div key={item._key}>
                        <dt>{item.label}</dt>
                        <dd>{item.description}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {hasGrounding && (
                  <p>
                    <Icon name="layers" />
                    {preCallCard.groundingLabel} <span>{preCallCard.groundingSources}</span>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </Container>

      {industries?.items?.length > 0 && (
        <Container>
          <div className={styles.industries}>
            {industries.label && <span>{industries.label}</span>}
            {industries.items.map((industry) => (
              <b key={industry}>{industry}</b>
            ))}
          </div>
        </Container>
      )}
    </section>
  );
}
