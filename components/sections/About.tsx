import Image from "next/image";
import { AboutShapes } from "@/components/DecorShapes";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <AboutShapes />
      <div className={styles.inner}>
        <p className={styles.eyebrow}>07 — The Thinking</p>
        <h2 className={styles.headline}>The thinking behind the work.</h2>
        <div className={styles.grid}>
          <div>
            <p className={styles.lede}>
              Not a studio. One person, a decade in, working closely with brands who want their
              site to say something true.
            </p>
            <p className={styles.paragraph}>
              Ekansh Kothiyal has spent a decade building large-scale applications — technically
              leading conversion and experimentation work for e-commerce, finance and media
              brands across the US, EU and UK.
            </p>
            <p className={styles.paragraphLast}>
              With a background in Indian psychology and design — and an ongoing fascination with
              why people do what they do, online and off — he helps clients craft stories that
              convert and architects robust solutions across e-commerce, learning and editorial
              domains.
            </p>
            <p className={styles.signoff}>
              Based in Dehradun. Working with brands who want their site to say something true.
            </p>
          </div>
          <div className={styles.portraitCol}>
            <div className={styles.portraitFrame}>
              <Image
                src="/assets/ek-portrait.jpg"
                alt="Ekansh Kothiyal"
                fill
                sizes="300px"
                className={styles.portraitImg}
              />
            </div>
            <span className={styles.mediumLink}>Writes on code &amp; consciousness — on Medium</span>
          </div>
        </div>
      </div>
    </section>
  );
}
