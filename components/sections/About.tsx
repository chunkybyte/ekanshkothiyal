import Image from "next/image";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>07 — The Thinking</p>
        <h2 className={styles.headline}>The thinking behind the work.</h2>

        <div className={styles.grid}>
          <div className={styles.story}>
            <p className={styles.lede}>
              Not a studio. One person, a decade in, working closely with brands who want their
              site to say something true.
            </p>
            <p className={styles.paragraph}>
              I&apos;ve spent a decade building large-scale applications — technically leading
              conversion and experimentation work for e-commerce, finance, and media brands across
              the US, EU, and UK.
            </p>
            <p className={styles.paragraphLast}>
              With a background in Indian psychology and design — and an ongoing fascination with
              why people do what they do, online and off — I help clients craft stories that
              convert and architect robust solutions across e-commerce, learning, and editorial
              domains.
            </p>
            <p className={styles.signoff}>
              Based in Dehradun. Working directly with founders and teams worldwide.
            </p>
          </div>

          <div className={styles.aside}>
            <figure className={styles.portraitCard}>
              <div className={styles.portraitFrame}>
                <Image
                  src="/assets/ek-portrait.jpg"
                  alt="Ekansh Kothiyal"
                  fill
                  sizes="(max-width: 820px) 100vw, 360px"
                  className={styles.portraitImg}
                />
              </div>
              <figcaption className={styles.caption}>
                <span className={styles.captionName}>Ekansh Kothiyal</span>
                <span className={styles.captionLoc}>Dehradun · Worldwide</span>
              </figcaption>
            </figure>

            <a
              href="https://ekanshkothiyal.medium.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mediumCard}
            >
              <span className={styles.mediumLabel}>Writing</span>
              <span className={styles.mediumText}>
                I write on code &amp; consciousness — on{" "}
                <span style={{ whiteSpace: "nowrap" }}>Medium →</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
