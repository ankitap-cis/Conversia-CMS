import Image from "next/image";
import Icon from "@/components/Icon";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./Home.module.css";

export default function WorkFlowSection({ data }) {
  if (!data) return null;
  const { title, description, diagram, diagramAlt, swipeHint, foundationLabel } = data;

  return (
    <section className="surface-subtle">
      <Container wide>
        <SectionHeading centered title={title} description={description?.trim()} />
        {diagram?.url && (
          <Image
            className={styles.diagram}
            src={diagram.url}
            alt={diagramAlt || ""}
            width={diagram.width || 1500}
            height={diagram.height || 850}
            sizes="(max-width: 768px) 720px, 1200px"
          />
        )}
        {swipeHint && <p className={styles.swipe}>{swipeHint}</p>}
        {foundationLabel && (
          <p className={styles.foundationLabel}>
            <Icon name="layers" />
            {foundationLabel}
          </p>
        )}
      </Container>
    </section>
  );
}
