import { MethodShapes } from "@/components/DecorShapes";
import styles from "./Method.module.css";

const steps = [
  {
    num: "01",
    label: "Read",
    text: "I read your site the way your customer does — where the story breaks, where they hesitate, where the wrong question gets asked.",
  },
  {
    num: "02",
    label: "Rewrite",
    text: "Before a pixel moves, the argument is rewritten: who you're speaking to, what they already want, and the exact order it must be said.",
  },
  {
    num: "03",
    label: "Build",
    text: "Copy, structure and interface ship as one argument — the right visitor walked, step by step, to the right decision.",
  },
  {
    num: "04",
    label: "Measure",
    text: "Results are monitored, not assumed. Bounce, depth, conversion — the story keeps earning its place.",
  },
];

const rewrites = [
  {
    before: '"We build websites for small businesses."',
    after: '"You\'ve outgrown the site that got you here. Let\'s build the one that takes you further."',
  },
  {
    before: '"About us — founded in 2014, we\'re a passionate team."',
    after: '"You\'re not hiring a founding year. You\'re hiring whether we understand your customer."',
  },
  {
    before: '"Contact us today for a free quote."',
    after: '"Tell me what your site is supposed to say. I\'ll tell you who\'s mishearing it."',
  },
];

export default function Method() {
  return (
    <section id="method" className={styles.section}>
      <MethodShapes />
      <div className={styles.inner}>
        <p className={styles.eyebrow}>04 — The Method</p>
        <h2 className={styles.headline}>How the story gets rewritten.</h2>
        <p className={styles.lede}>
          Four moves, every engagement. No guesswork, and no redesign for its own sake.
        </p>

        <div className={styles.stepsGrid}>
          {steps.map((step) => (
            <div className={styles.step} key={step.num}>
              <div className={styles.stepHead}>
                <span className={styles.stepNum}>{step.num}</span>
                <span className={styles.stepLabel}>{step.label}</span>
              </div>
              <p className={styles.stepText}>{step.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.proof}>
          <p className={styles.proofEyebrow}>Proof — the rewrite, in practice</p>
          <h3 className={styles.proofHeadline}>Same facts. A line that actually sells.</h3>
          <p className={styles.proofLede}>
            Most sites describe themselves. A story speaks to the person reading it. Three
            rewrites, pulled from real audits:
          </p>

          <div className={styles.rewrites}>
            {rewrites.map((r) => (
              <div className={styles.card} key={r.before}>
                <span className={styles.tag}>Before</span>
                <p className={styles.before}>{r.before}</p>
                <span className={styles.arrow}>↓</span>
                <span className={styles.tagAfter}>After</span>
                <p className={styles.after}>{r.after}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
