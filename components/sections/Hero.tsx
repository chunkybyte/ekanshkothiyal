import { PremiseShapes } from "@/components/DecorShapes";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="premise" className={styles.section}>
      <PremiseShapes />
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Conversion &amp; UX Consultant · Dehradun — Working worldwide</p>
        <h1 className={styles.headline}>
          Your site is telling the <em>wrong story.</em>
        </h1>
        <p className={styles.lede}>
          I don&apos;t optimise pages. I rewrite the story your site tells — so the right visitor
          feels understood, and the right decision feels obvious.
        </p>
        <div className={styles.actions}>
          <a href="#contact" className={styles.ctaPrimary}>
            Start the conversation
          </a>
          <a href="#work" className={styles.ctaSecondary}>
            See selected work
          </a>
        </div>
        <div className={styles.proof}>
          <span className={styles.proofRule} />
          <p className={styles.proofText}>
            A decade leading conversion and design for Fortune&nbsp;500 retailers, banks, and
            global media.
          </p>
        </div>
      </div>
    </section>
  );
}
