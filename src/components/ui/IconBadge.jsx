export default function IconBadge({ children, tone = "purple", className = "" }) {
  const tones = {
    purple: "bg-brand-purple/10 text-brand-purple",
    rust: "bg-brand-rust/10 text-brand-rust",
    neutral: "bg-surface-subtle text-brand-purple",
  };

  return (
    <span
      className={`inline-flex size-10 shrink-0 items-center justify-center rounded-lg ${tones[tone] ?? tones.purple} ${className}`.trim()}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
