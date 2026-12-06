"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./Header.module.css";

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#method", label: "Method" },
  { href: "#about", label: "About" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth > 760) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <a href="#premise" className={styles.logoLink} onClick={closeMenu}>
          <Image
            src="/assets/ek-wordmark.png"
            alt="ekanshkothiyal"
            width={424}
            height={108}
            className={styles.wordmark}
            priority
          />
          <span className={styles.tagline}>Conversion &amp; UX Consultant</span>
        </a>

        <nav className={styles.nav} aria-label="Primary">
          <span className={styles.topLinks}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            ))}
          </span>
          <a href="#contact" className={styles.cta}>
            Get in touch
          </a>
          <button
            ref={toggleBtnRef}
            type="button"
            className={styles.menuBtn}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={styles.menuIcon} aria-hidden="true">
              {menuOpen ? "✕" : "☰"}
            </span>
          </button>
        </nav>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className={styles.drawer} aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.drawerLink}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className={styles.drawerCta} onClick={closeMenu}>
            Get in touch
          </a>
        </nav>
      )}
    </header>
  );
}
