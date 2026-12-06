import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} data-surface="dark">
      <div className={styles.inner}>
        <Image
          src="/assets/ek-wordmark.png"
          alt="ekanshkothiyal"
          width={424}
          height={108}
          className={styles.wordmark}
        />
        <span className={styles.meta}>Conversion &amp; UX Consultant · © {year}</span>
      </div>
    </footer>
  );
}
