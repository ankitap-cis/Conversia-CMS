// Renders plain text where **double asterisks** mark bold words
// (used for table cells and notes, which editors type as plain text).
export default function InlineBold({ text }) {
  if (!text) return null;
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? <b key={i}>{part.slice(2, -2)}</b> : part,
  );
}
