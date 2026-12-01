import Link from "next/link";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./Home.module.css";

export default function ServicesSection({ data }) {
  if (!data) return null;
  const { eyebrow, title, description, cards = [] } = data;

  return (
    <section className="surface-subtle">
      <Container>
        <SectionHeading centered eyebrow={eyebrow} title={title} description={description} />
        {cards?.length > 0 && (
          <div className="grid-3 mt-10">
            {cards.map((card) => (
              <div className={styles.serviceCard} key={card._key}>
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
      </Container>
    </section>
  );
}
