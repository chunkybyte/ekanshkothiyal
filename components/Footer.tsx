import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Image
          src="/assets/ek-wordmark.png"
          alt="ekanshkothiyal"
          width={424}
          height={108}
          className={styles.wordmark}
        />
        <span className={styles.meta}>Conversion &amp; UX Consultant · © 2026</span>
      </div>
    </footer>
  );
}
