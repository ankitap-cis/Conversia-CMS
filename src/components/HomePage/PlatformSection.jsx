import Link from "next/link";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import InlineRichText from "@/components/ui/InlineRichText";
import SectionHeading from "@/components/ui/SectionHeading";
import PlatformTabs from "./PlatformTabs";
import styles from "./Home.module.css";

export default function PlatformSection({ data }) {
  if (!data) return null;
  const { eyebrow, title, description, tabs = [], foundation, link } = data;
  const labels = {
    hint: data.hint,
    momentLabel: data.momentLabel || "The moment",
    contextLabel: data.contextLabel || "Draws on",
    contextText: data.contextText,
    exploreLabel: data.exploreLabel || "Explore",
  };

  return (
    <section>
      <Container wide>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description?.length ? <InlineRichText value={description} /> : null}
        />

        {tabs?.length > 0 && <PlatformTabs tabs={tabs} labels={labels} />}

        {(foundation?.label || foundation?.items?.length > 0) && (
          <div className={styles.foundation}>
            {foundation.label && <p><Icon name="layers" />{foundation.label}</p>}
            {foundation.items?.length > 0 && (
              <ul>{foundation.items.map((label) => <li key={label}>{label}</li>)}</ul>
            )}
          </div>
        )}

        {link?.text && link.href && (
          <div className="text-center mt-6"><Link className="arrow" href={link.href}>{link.text}</Link></div>
        )}
      </Container>
    </section>
  );
}
