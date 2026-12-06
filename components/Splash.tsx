"use client";

import { useEffect, useState } from "react";
import styles from "./Splash.module.css";

const SPLASH_KEY = "ek_splash_seen";
const SPLASH_DURATION_MS = 2200;

export default function Splash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduce = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let alreadySeen = document.documentElement.dataset.splashSeen === "1";

    if (!alreadySeen) {
      try {
        alreadySeen = sessionStorage.getItem(SPLASH_KEY) === "1";
      } catch {
        alreadySeen = false;
      }
    }

    if (reduce || alreadySeen) {
      document.documentElement.dataset.splashSeen = "1";
      const hideTimer = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(hideTimer);
    }

    try {
      sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      // Ignore storage failures in restricted contexts.
    }

    const timer = setTimeout(() => {
      document.documentElement.dataset.splashSeen = "1";
      setVisible(false);
    }, SPLASH_DURATION_MS);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div id="splash" className={styles.splash} aria-hidden="true">
      <div className={styles.ring} />
      <div className={styles.textWrap}>
        <span className={styles.eyebrow}>Hello there!</span>
        <span className={styles.headline}>
          Optimise your <em>story.</em>
        </span>
      </div>
    </div>
  );
}
