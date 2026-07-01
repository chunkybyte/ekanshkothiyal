"use client";

import { useEffect, useState } from "react";
import styles from "./Splash.module.css";

export default function Splash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduce = !!(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    const timer = setTimeout(() => setVisible(false), reduce ? 0 : 3400);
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
