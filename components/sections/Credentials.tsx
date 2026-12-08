import type { ReactNode } from "react";
import styles from "./Credentials.module.css";

interface CredentialCell {
  label: string;
  role: string;
  text: string;
  icon: ReactNode;
}

const cells: CredentialCell[] = [
  {
    label: "Global Business & Investing Media",
    role: "Lead Dev",
    text: "Senior-most developer · ground-up WordPress build for a Fortune-class media advisor.",
    icon: (
      <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="20" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.25" />
        <line x1="8" y1="10" x2="15" y2="10" stroke="currentColor" strokeWidth="1.25" />
        <line x1="8" y1="13.5" x2="13" y2="13.5" stroke="currentColor" strokeWidth="1.25" />
        <path
          d="M8 19L12.5 15.5L15.5 17.5L20 12"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 12H20V14.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Subscription Retail · US",
    role: "CRO · A/B",
    text: "A/B testing and conversion experimentation for a household-name DTC brand.",
    icon: (
      <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
        <path
          d="M14 5L22 9.2V18.8L14 23L6 18.8V9.2L14 5Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path d="M6 9.2L14 13.4L22 9.2" stroke="currentColor" strokeWidth="1.25" />
        <line x1="14" y1="13.4" x2="14" y2="23" stroke="currentColor" strokeWidth="1.25" />
        <path d="M10 7.1L18 11.3" stroke="currentColor" strokeWidth="1.25" strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    label: "Consumer Banking",
    role: "Platform",
    text: "Enterprise web platform work for a major international bank.",
    icon: (
      <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
        <path
          d="M4.5 10.5L14 5.5L23.5 10.5H4.5Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <line x1="7.5" y1="10.5" x2="7.5" y2="19.5" stroke="currentColor" strokeWidth="1.25" />
        <line x1="11.8" y1="10.5" x2="11.8" y2="19.5" stroke="currentColor" strokeWidth="1.25" />
        <line x1="16.2" y1="10.5" x2="16.2" y2="19.5" stroke="currentColor" strokeWidth="1.25" />
        <line x1="20.5" y1="10.5" x2="20.5" y2="19.5" stroke="currentColor" strokeWidth="1.25" />
        <line x1="4.5" y1="20" x2="23.5" y2="20" stroke="currentColor" strokeWidth="1.25" />
        <line x1="3.5" y1="22.5" x2="24.5" y2="22.5" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    ),
  },
  {
    label: "Apparel & Family Retail · US",
    role: "UX · CRO",
    text: "Front-end and conversion lead for a national children's apparel retailer.",
    icon: (
      <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
        <path
          d="M14 9.5C14 8.2 15.6 7.5 15.6 6.3C15.6 5.4 14.9 4.8 14 4.8C13.1 4.8 12.4 5.4 12.4 6.2"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M14 9.5L23 16.5C23.8 17.1 23.4 18.5 22.3 18.5H5.7C4.6 18.5 4.2 17.1 5 16.5L14 9.5Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <line x1="9" y1="21.5" x2="19" y2="21.5" stroke="currentColor" strokeWidth="1.25" strokeDasharray="2.5 2.5" />
      </svg>
    ),
  },
  {
    label: "Food & Gifting E-commerce",
    role: "E-Commerce",
    text: "Experience and UX for a leading US gifting and fresh-food retailer.",
    icon: (
      <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
        <rect x="5" y="10.5" width="18" height="3.8" rx="1" stroke="currentColor" strokeWidth="1.25" />
        <rect x="6.5" y="14.3" width="15" height="8.2" rx="1" stroke="currentColor" strokeWidth="1.25" />
        <line x1="14" y1="10.5" x2="14" y2="22.5" stroke="currentColor" strokeWidth="1.25" />
        <path
          d="M14 10.5C12.2 10.5 9.5 9.2 9.5 7.4C9.5 6.2 10.5 5.5 11.5 5.5C13 5.5 14 7.8 14 10.5Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M14 10.5C15.8 10.5 18.5 9.2 18.5 7.4C18.5 6.2 17.5 5.5 16.5 5.5C15 5.5 14 7.8 14 10.5Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
      </svg>
    ),
  },
  {
    label: "CPG & Wellness",
    role: "Product UX",
    text: "Product design and UX for a global health and wellness portfolio.",
    icon: (
      <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
        <path
          d="M11.5 5.5H16.5V8.5L19 11V21.5C19 22.3 18.3 23 17.5 23H10.5C9.7 23 9 22.3 9 21.5V11L11.5 8.5V5.5Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <line x1="10.5" y1="5.5" x2="17.5" y2="5.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        <path
          d="M14 18.5C14 15.8 15.8 14 17 13.5C16.8 15.6 15.8 17.5 14 18.5Z"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M14 18.5C14 16.2 12.4 14.8 11.2 14.3C11.4 16.1 12.4 17.7 14 18.5Z"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function Credentials() {
  return (
    <section id="credentials" className={styles.section} data-surface="dark">
      <div className={styles.inner}>
        <div className={styles.headRow}>
          <div>
            <p className={styles.eyebrow}>02 — The Credentials</p>
            <h2 className={styles.headline}>
              You&apos;ve already seen the work. You just didn&apos;t see my name on it.
            </h2>
            <p className={styles.lede}>
              For ten years I&apos;ve been the senior-most developer and design lead inside the
              studios that build for the world&apos;s largest brands. Contracts keep their logos off
              this page — not the standard of the work.
            </p>
          </div>

          <div className={styles.ndaSeal} aria-hidden="true">
            <svg viewBox="0 0 120 120" width="116" height="116" fill="none">
              <circle
                cx="60"
                cy="60"
                r="55"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="3 3"
                opacity="0.45"
              />
              <circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="0.9" opacity="0.28" />
              <line x1="28" y1="51" x2="92" y2="51" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />
              <line x1="28" y1="69" x2="92" y2="69" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />
              <text
                x="60"
                y="43"
                textAnchor="middle"
                fill="currentColor"
                fontSize="8.5"
                letterSpacing="2.2"
                opacity="0.72"
              >
                FORTUNE 500
              </text>
              <text
                x="60"
                y="63.5"
                textAnchor="middle"
                fill="var(--accent-on-dark)"
                fontSize="11"
                fontWeight="600"
                letterSpacing="2.6"
              >
                UNDER NDA
              </text>
              <text
                x="60"
                y="81"
                textAnchor="middle"
                fill="currentColor"
                fontSize="8.5"
                letterSpacing="2"
                opacity="0.72"
              >
                10+ YEARS
              </text>
            </svg>
          </div>
        </div>

        <div className={styles.grid}>
          {cells.map((cell) => (
            <div className={styles.cell} key={cell.label}>
              <div className={styles.cellTop}>
                <span className={styles.iconBox}>{cell.icon}</span>
                <span className={styles.roleTag}>{cell.role}</span>
              </div>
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
