import { ContactShapes } from "@/components/DecorShapes";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.section} data-surface="dark">
      <ContactShapes />
      <div className={styles.inner}>
        <p className={styles.eyebrow}>08 — The Conversation</p>
        <h2 className={styles.headline}>
          Let&apos;s talk about your <em>site&apos;s story.</em>
        </h2>
        <p className={styles.lede}>
          Tell me what your site is supposed to say — and who keeps mishearing it.
        </p>
        <div className={styles.actions}>
          <a href="mailto:ekothiyal+hello@gmail.com" className={styles.ctaPrimary}>
            Start the conversation
          </a>
          <a href="mailto:ekothiyal+hello@gmail.com" className={styles.emailLink}>
            ekothiyal+hello@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
