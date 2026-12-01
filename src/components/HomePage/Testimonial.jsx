import styles from "./Home.module.css";

export default function Testimonial({ data }) {
  return (
    <figure className={styles.quoteCard}>
      {data.label && <span>{data.label}</span>}
      <blockquote>“{data.quote}”</blockquote>
      <figcaption><b>{data.name}</b>{data.role}</figcaption>
    </figure>
  );
}
