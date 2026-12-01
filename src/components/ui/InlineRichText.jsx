import { PortableText } from "next-sanity";

// Renders a short Sanity rich text value (bold/italic only) inline, so it can sit
// inside an existing <p>. Plain strings are rendered as-is.
const components = {
  block: { normal: ({ children }) => <>{children}</> },
};

export default function InlineRichText({ value }) {
  if (!value) return null;
  if (typeof value === "string") return value;
  return <PortableText value={value} components={components} />;
}
