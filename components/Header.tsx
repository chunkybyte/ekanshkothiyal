import Image from "next/image";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <a href="#premise" className={styles.logoLink}>
        <Image
          src="/assets/ek-wordmark.png"
          alt="ekanshkothiyal"
          width={424}
          height={108}
          className={styles.wordmark}
          priority
        />
        <span className={styles.tagline}>Conversion &amp; UX Consultant</span>
      </a>
      <nav className={styles.nav}>
        <span className={styles.topLinks}>
          <a href="#work" className={styles.navLink}>
            Work
          </a>
          <a href="#method" className={styles.navLink}>
            Method
          </a>
          <a href="#about" className={styles.navLink}>
            About
          </a>
        </span>
        <a href="#contact" className={styles.cta}>
          Get in touch
        </a>
      </nav>
    </header>
  );
}
