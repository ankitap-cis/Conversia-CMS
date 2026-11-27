export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  className = "",
}) {
  return (
    <header
      className={`sh ${centered ? "center" : ""} ${className}`.trim()}
    >
      {eyebrow ? (
        <p className="eyebrow">{eyebrow}</p>
      ) : null}
      <h2>{title}</h2>
      {description ? (
        <p className="lead">{description}</p>
      ) : null}
    </header>
  );
}
