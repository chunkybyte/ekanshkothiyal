import { AiShapes } from "@/components/DecorShapes";
import styles from "./FoundByAI.module.css";

export default function FoundByAI() {
  return (
    <section id="ai" className={styles.section} data-surface="dark">
      <AiShapes />
      <div className={styles.inner}>
        <p className={styles.eyebrow}>06 — Found by AI</p>
        <h2 className={styles.headline}>
          Built for humans. <em>Discovered by AI.</em>
        </h2>
        <p className={styles.paragraph}>
          Search is becoming conversation. People ask, and an AI answers — often without a single
          click. A site that reads clearly to a person now has to read clearly to a model, too.
        </p>
        <p className={styles.paragraph}>
          Generative Engine Optimisation is structure as hospitality: clean semantics, honest
          claims, and a story legible enough that an answer engine can quote you correctly.
        </p>
        <div className={styles.pills}>
          <span className={styles.pill}>Semantic clarity</span>
          <span className={styles.pill}>Quotable answers</span>
          <span className={styles.pill}>Honest authority</span>
        </div>
        <div className={styles.quoteBlock}>
          <p className={styles.quote}>
            The brands showing up in AI answers today built that presence twelve months ago. The
            window is open. It won&apos;t stay that way.
          </p>
        </div>
      </div>
    </section>
  );
}
