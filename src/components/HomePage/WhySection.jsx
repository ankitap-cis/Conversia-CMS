import Link from "next/link";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./Home.module.css";

export default function WhySection({ data }) {
  if (!data) return null;
  const { eyebrow, title, description, cards = [], trust, founder } = data;

  return (
    <section>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        {cards?.length > 0 && (
          <div className="grid-3 mt-10">
            {cards.map((card) => (
              <div className={styles.whyCard} key={card._key}>
                {card.icon && <IconBadge><Icon name={card.icon} /></IconBadge>}
                <h3>{card.title}</h3>
                {card.description && <p>{card.description}</p>}
                {card.link?.text && card.link.href && (
                  <Link className="arrow" href={card.link.href}>{card.link.text}</Link>
                )}
              </div>
            ))}
          </div>
        )}

        {trust?.items?.length > 0 && (
          <div className={styles.trust}>
            {trust.title && <p>{trust.title}</p>}
            <ul>
              {trust.items.map((item) => (
                <li key={item._key}>
                  {item.icon && <IconBadge tone="neutral"><Icon name={item.icon} /></IconBadge>}
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        )}

        {founder?.name && (
          <div className={styles.founder}>
            {founder.initials && <div className={styles.founderInitials}>{founder.initials}</div>}
            <div>
              <p>
                <b>{founder.name}</b> {founder.role && <span>{founder.role}</span>}{" "}
                {founder.linkedinUrl && (
                  <a
                    className={styles.linkedIn}
                    href={founder.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${founder.name} on LinkedIn`}
                  >
                    LinkedIn
                  </a>
                )}
              </p>
              {founder.details?.map((line) => <small key={line}>{line}</small>)}
            </div>
            {founder.link?.text && founder.link.href && (
              <Link className="arrow" href={founder.link.href}>{founder.link.text}</Link>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
