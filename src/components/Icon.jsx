import * as icons from "lucide-react";

function toPascalCase(name) {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

export default function Icon({ name, className = "", size, ...props }) {
  if (!name) return null;

  const LucideIcon = icons[toPascalCase(name)];
  if (!LucideIcon) return null;

  return <LucideIcon className={className} size={size} {...props} />;
}
