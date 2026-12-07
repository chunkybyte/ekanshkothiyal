import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} data-surface="dark">
      <div className={styles.inner}>
        <a href="#premise" className={styles.wordmark}>
          Ekansh Kothiyal
        </a>
        <span className={styles.meta}>Conversion &amp; UX Consultant · © {year}</span>
      </div>
    </footer>
  );
}
