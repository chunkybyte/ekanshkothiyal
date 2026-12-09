import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} data-surface="dark">
      <div className={styles.inner}>
        <a href="#premise" className={styles.wordmark}>
          Ekansh Kothiyal
        </a>
        <div className={styles.right}>
          <span className={styles.meta}>Conversion &amp; UX Consultant · © {year}</span>
          <a href="#premise" className={styles.topLink}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
