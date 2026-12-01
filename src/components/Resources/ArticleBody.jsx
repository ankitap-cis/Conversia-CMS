import Image from "next/image";
import { PortableText } from "next-sanity";
import Icon from "@/components/Icon";
import InlineBold from "@/components/ui/InlineBold";
import styles from "./Article.module.css";

const isExternal = (href = "") => /^https?:\/\//.test(href);

// Image or chart. Hidden until the image is uploaded in the Studio.
export function Figure({ value, className = styles.img, priority = false }) {
  const img = value?.image;
  if (!img?.url) return null;
  const isSvg = img.url.endsWith(".svg");
  const image = (
    <Image
      className={value.title || value.note ? styles.figImage : undefined}
      src={img.url}
      alt={value.alt || ""}
      width={img.width || 1600}
      height={img.height || 900}
      sizes="(max-width: 768px) 100vw, 736px"
      priority={priority}
      unoptimized={isSvg}
    />
  );
  if (!value.title && !value.note) return <figure className={className}>{image}</figure>;
  return (
    <figure className={styles.fig}>
      {value.title && <figcaption className={styles.figTitle}>{value.title}</figcaption>}
      {image}
      {value.note && <p className={styles.figNote}><InlineBold text={value.note} /></p>}
    </figure>
  );
}

function DataTable({ value }) {
  const { title, subtitle, columns = [], rows = [], numberRows, highlightColumn, note } = value;
  return (
    <figure className={styles.fig}>
      {(title || subtitle) && (
        <figcaption className={styles.figTitle}>
          {title}
          {subtitle && <span>{subtitle}</span>}
        </figcaption>
      )}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>{columns.map((col, i) => <th key={i} scope="col">{col}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={row._key}>
                {row.cells?.map((cell, c) =>
                  c === 0 ? (
                    <th key={c} scope="row">
                      {numberRows && <span className={styles.n}>{r + 1}</span>}
                      <InlineBold text={cell} />
                    </th>
                  ) : (
                    <td
                      key={c}
                      data-label={columns[c]}
                      className={highlightColumn === c + 1 ? styles.highlight : undefined}
                    >
                      <InlineBold text={cell} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className={styles.figNote}><InlineBold text={note} /></p>}
    </figure>
  );
}

function StepsList({ value }) {
  return (
    <figure className={styles.fig}>
      {value.title && <figcaption className={styles.figTitle}>{value.title}</figcaption>}
      <ol className={styles.five}>
        {value.steps?.map((step, i) => (
          <li key={step._key}>
            <span className={styles.n}>{i + 1}</span>
            <b>{step.title}</b>
            {step.text && <span>{step.text}</span>}
          </li>
        ))}
      </ol>
      {value.note && <p className={styles.figNote}><InlineBold text={value.note} /></p>}
    </figure>
  );
}

const components = {
  types: {
    figure: ({ value }) => <Figure value={value} />,
    callout: ({ value }) => (
      <p className={styles.note}>
        <Icon name="file-chart-column" aria-hidden="true" />
        {value.text}
      </p>
    ),
    dataTable: DataTable,
    stepsList: StepsList,
  },
  marks: {
    link: ({ value, children }) =>
      isExternal(value?.href) ? (
        <a href={value.href} target="_blank" rel="noopener noreferrer">{children}</a>
      ) : (
        <a href={value?.href}>{children}</a>
      ),
  },
};

export default function ArticleBody({ value }) {
  if (!value?.length) return null;
  return (
    <div className={styles.text}>
      <PortableText value={value} components={components} />
    </div>
  );
}
