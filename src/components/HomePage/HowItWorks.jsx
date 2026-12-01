import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./Home.module.css";

export default function HowItWorksSection({ data }) {
  if (!data) return null;
  // Schema field names: title = eyebrow, description = heading, explanation = intro paragraph
  const { title, description, explanation, diagram, diagramAlt, swipeHint, steps = [], quote, link } = data;

  return (
    // id is the target of the hero's "See how it works" link (#how-it-works)
    <section id="how-it-works" className="surface-subtle scroll-mt-20">
      <Container>
        <SectionHeading centered eyebrow={title} title={description} description={explanation} />
        {diagram?.url && (
          <Image
            className={styles.diagram}
            src={diagram.url}
            alt={diagramAlt || ""}
            width={diagram.width || 1500}
            height={diagram.height || 900}
            sizes="(max-width: 768px) 720px, 1200px"
          />
        )}
        {swipeHint && <p className={styles.swipe}>{swipeHint}</p>}
      </Container>

      <Container>
        {steps?.length > 0 && (
          <div className="grid-3 mt-12">
            {steps.map((step) => (
              <div className="info" key={step._key}>
                <h3>{step.title}</h3>
                {step.description && <p>{step.description}</p>}
              </div>
            ))}
          </div>
        )}

        {quote?.text && (
          <figure className="q-bracket mt-8">
            <blockquote>“{quote.text}”</blockquote>
            {(quote.author || quote.role) && (
              <figcaption>
                {quote.author && <b>{quote.author}</b>}
                {quote.role}
              </figcaption>
            )}
          </figure>
        )}

        {link?.text && link.href && (
          <div className="text-center mt-6">
            <Link className="arrow" href={link.href}>{link.text}</Link>
          </div>
        )}
      </Container>
    </section>
  );
}
