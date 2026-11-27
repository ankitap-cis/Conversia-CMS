import Link from "next/link";

const variants = {
  primary: "bg-brand-rust text-white hover:bg-brand-rust-dark",
  inverse: "bg-white text-brand-purple hover:bg-brand-purple/10",
  outline: "border border-white bg-transparent text-white hover:bg-white/10",
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "default",
  className = "",
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center rounded-[2px] px-5 py-2.5 text-sm font-bold uppercase tracking-[0.06em] no-underline transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-purple ${variants[variant] ?? variants.primary} ${size === "large" ? "min-h-[3.25rem] px-7 text-base" : ""} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}
