export default function Container({ children, wide = false, className = "" }) {
  return (
    <div
      className={`page-container ${wide ? "page-container-wide" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
