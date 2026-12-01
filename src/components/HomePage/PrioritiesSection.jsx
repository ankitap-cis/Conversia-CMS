import Link from "next/link";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./Home.module.css";

export default function PrioritiesSection({ data }) {
  if (!data) return null;
  const { title, description, pullText, items = [], cta } = data;

  return (
    // id is the target of the header's "Solutions overview" button (/#priorities)
    <section id="priorities" className="scroll-mt-20">
      <Container>
        <SectionHeading centered title={title} description={description} />
        {pullText && <p className="pull text-center mx-auto">{pullText}</p>}

        {items?.length > 0 && (
          <div className="grid-3 mt-10">
            {items.map((item) => {
              const content = (
                <>
                  {item.icon && (
                    <IconBadge tone="rust">
                      <Icon name={item.icon} />
                    </IconBadge>
                  )}
                  <h3>{item.title}</h3>
                  {item.description && <p>{item.description}</p>}
                </>
              );
              return item.href ? (
                <Link className={styles.priorityCard} href={item.href} key={item._key}>{content}</Link>
              ) : (
                <div className={styles.priorityCard} key={item._key}>{content}</div>
              );
            })}
          </div>
        )}

        {cta?.text && cta.link && (
          <div className="flex justify-center mt-10">
            <Link className="btn" href={cta.link}>{cta.text}</Link>
          </div>
        )}
      </Container>
    </section>
  );
}
