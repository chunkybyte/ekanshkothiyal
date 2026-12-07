import Image from "next/image";
import styles from "./About.module.css";

const engagementSteps = [
  "Reading your site as a sceptical buyer",
  "Pinpointing where trust & clarity break",
  "Rewriting the argument before pixels move",
  "Structuring semantics for humans & AI",
  "Shipping copy, UX & code as one",
  "Measuring bounce, depth & conversion",
];

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.frame}>
        {/* Top split header row */}
        <div className={styles.topRow}>
          <div className={styles.topLeft}>
            <p className={styles.eyebrow}>07 — The Thinking</p>
            <h2 className={styles.headline}>The thinking behind the work.</h2>
          </div>

          <div className={styles.topRight}>
            <p className={styles.lede}>
              Not a studio. One person, a decade in — working directly with founders and teams
              worldwide after ten years leading conversion and design for Fortune 500 retail,
              banking, and media brands.
            </p>
            <p className={styles.paragraph}>
              With a background in Indian psychology and design — and an ongoing fascination with
              why people do what they do, online and off — I help brands craft stories that convert
              and build the architecture to carry them.
            </p>
            <a href="#contact" className={styles.cta}>
              Start the conversation
            </a>
          </div>
        </div>

        {/* 3-panel editorial triptych */}
        <div className={styles.triptych}>
          {/* Left panel: Low-key editorial portrait */}
          <figure className={styles.panel}>
            <div className={styles.portraitMat}>
              <Image
                src="/assets/ek-portrait.jpg"
                alt="Ekansh Kothiyal"
                fill
                sizes="(max-width: 900px) 100vw, 340px"
                className={styles.portraitImg}
              />
              <div className={styles.portraitVignette} aria-hidden="true" />
              <div className={styles.prismStreak} aria-hidden="true" />
            </div>
            <figcaption className={styles.caption}>
              <span className={styles.captionBrand}>ekanshkothiyal</span>
              <span className={styles.captionMeta}>
                <strong>EKANSH KOTHIYAL</strong>
                <span>DEHRADUN · WORLDWIDE</span>
              </span>
            </figcaption>
          </figure>

          {/* Center panel: Atmospheric process checklist */}
          <figure className={styles.panelCenter}>
            <div className={styles.processMat}>
              <div className={styles.processGlow} aria-hidden="true" />
              <div className={styles.processInner}>
                <div className={styles.processPill}>
                  <span className={styles.pillDot} aria-hidden="true" />
                  <span>Site Story Engagement</span>
                </div>

                <ol className={styles.stepList}>
                  {engagementSteps.map((step) => (
                    <li key={step} className={styles.stepItem}>
                      <span className={styles.stepCheck} aria-hidden="true">
                        <svg viewBox="0 0 12 12" width="10" height="10" fill="none">
                          <path
                            d="M2.5 6.2L4.9 8.5L9.5 3.6"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className={styles.stepText}>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <figcaption className={styles.caption}>
              <span className={styles.captionBrand}>the method</span>
              <span className={styles.captionMeta}>
                <strong>END-TO-END</strong>
                <span>STORY · UX · CODE</span>
              </span>
            </figcaption>
          </figure>

          {/* Right panel: Editorial writing card linking to Medium */}
          <figure className={styles.panel}>
            <a
              href="https://ekanshkothiyal.medium.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.writingMat}
            >
              <div className={styles.writingPrism} aria-hidden="true" />
              <div className={styles.writingInner}>
                <span className={styles.writingTag}>Essays &amp; Notes</span>
                <p className={styles.writingQuote}>
                  Why people do what they do — <em>online and off.</em>
                </p>
                <span className={styles.writingLink}>
                  Read on <span style={{ whiteSpace: "nowrap" }}>Medium →</span>
                </span>
              </div>
            </a>
            <figcaption className={styles.caption}>
              <span className={styles.captionBrand}>writing</span>
              <span className={styles.captionMeta}>
                <strong>MEDIUM</strong>
                <span>CODE &amp; CONSCIOUSNESS</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
