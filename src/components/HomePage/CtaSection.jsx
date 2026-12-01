import Link from "next/link";
import Container from "@/components/ui/Container";

export default function CtaSection({ data, className = "" }) {
  if (!data) return null;
  const { title, description, button } = data;

  return (
    <section className={`surface-brand cta ${className}`.trim()}>
      <Container>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
        {button?.text && button.href && <Link className="btn lg" href={button.href}>{button.text}</Link>}
      </Container>
    </section>
  );
}
