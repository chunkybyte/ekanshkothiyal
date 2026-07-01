import { ManifestoShapes } from "@/components/DecorShapes";
import styles from "./Manifesto.module.css";

export default function Manifesto() {
  return (
    <section id="manifesto" className={styles.section}>
      <ManifestoShapes />
      <div className={styles.inner}>
        <p className={styles.eyebrow}>03 — The Manifesto</p>
        <h2 className={styles.headline}>
          Most sites are built. <em>The best ones are written.</em>
        </h2>
        <p className={styles.paragraph}>
          A built site arranges components. A written site makes an argument — it knows who
          it&apos;s talking to, what they fear, what they already want, and the exact order those
          things must be said.
        </p>
        <p className={styles.paragraph}>
          Conversion isn&apos;t a trick of buttons and colours. It&apos;s what happens when a
          visitor reads themselves into your story and decides, quietly, that you understand
          them.
        </p>
        <div className={styles.quoteBlock}>
          <span className={styles.rule} />
          <p className={styles.quote}>Design is the typography of trust.</p>
          <span className={styles.ruleBottom} />
        </div>
      </div>
    </section>
  );
}
