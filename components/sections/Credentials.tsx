import { CredentialsShapes } from "@/components/DecorShapes";
import styles from "./Credentials.module.css";

const cells = [
  {
    label: "Global Business & Investing Media",
    text: "Senior-most developer · ground-up WordPress build for a Fortune-class media advisor.",
  },
  {
    label: "Subscription Retail · US",
    text: "A/B testing and conversion experimentation for a household-name DTC brand.",
  },
  {
    label: "Consumer Banking",
    text: "Enterprise web platform work for a major international bank.",
  },
  {
    label: "Apparel & Family Retail · US",
    text: "Front-end and conversion lead for a national children's apparel retailer.",
  },
  {
    label: "Food & Gifting E-commerce",
    text: "Experience and UX for a leading US gifting and fresh-food retailer.",
  },
  {
    label: "CPG & Wellness",
    text: "Product design and UX for a global health and wellness portfolio.",
  },
];

export default function Credentials() {
  return (
    <section id="credentials" className={styles.section} data-surface="dark">
      <CredentialsShapes />
      <div className={styles.inner}>
        <p className={styles.eyebrow}>02 — The Credentials</p>
        <h2 className={styles.headline}>
          You&apos;ve already seen the work. You just didn&apos;t see my name on it.
        </h2>
        <p className={styles.lede}>
          For ten years I&apos;ve been the senior-most developer and design lead inside the
          studios that build for the world&apos;s largest brands. Contracts keep their logos off
          this page — not the standard of the work.
        </p>

        <div className={styles.grid}>
          {cells.map((cell) => (
            <div className={styles.cell} key={cell.label}>
              <p className={styles.cellLabel}>{cell.label}</p>
              <p className={styles.cellText}>{cell.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.footRow}>
          <p className={styles.pullQuote}>
            The same rigour that ships for Fortune 500 brands — pointed at your site.
          </p>
          <p className={styles.disclaimer}>
            Names withheld under agency contract. Happy to walk through specifics on a call.
          </p>
        </div>
      </div>
    </section>
  );
}
