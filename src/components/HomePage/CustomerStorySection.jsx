import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Testimonial from "./Testimonial";
import styles from "./Home.module.css";

export default function CustomerStorySection({ data }) {
  if (!data) return null;
  const { eyebrow, title, description, pullText, testimonials = [], link, moreTitle, moreTestimonials = [] } = data;

  return (
    <section className="surface-tint">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        {pullText && <p className="pull">{pullText}</p>}

        {testimonials?.length > 0 && (
          <div className="grid-3 mt-10">
            {testimonials.map((t) => <Testimonial key={t._key} data={t} />)}
          </div>
        )}

        {link?.text && link.href && (
          <div className="text-center mt-8"><Link className="arrow" href={link.href}>{link.text}</Link></div>
        )}

        {moreTestimonials?.length > 0 && (
          <div className={styles.moreProof}>
            {moreTitle && <h3>{moreTitle}</h3>}
            <div className="grid-3">
              {moreTestimonials.map((t) => <Testimonial key={t._key} data={t} />)}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
