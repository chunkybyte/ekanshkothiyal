"use client";

import { useEffect, useRef } from "react";
import styles from "./Manifesto.module.css";

interface StatementSegment {
  text: string;
  accent?: boolean;
}

const statementSegments: StatementSegment[] = [
  { text: "Most sites are built." },
  { text: "The best ones are written.", accent: true },
  {
    text: "A built site arranges components. A written site makes an argument — it knows who it's talking to, what they fear, what they already want, and the exact order those things must be said.",
  },
];

const words: { word: string; accent?: boolean }[] = statementSegments.flatMap((seg) =>
  seg.text.split(/\s+/).map((word) => ({ word, accent: seg.accent })),
);

export default function Manifesto() {
  const statementRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = statementRef.current;
    if (!el) return;

    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-reveal-word]"));
    if (spans.length === 0) return;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      spans.forEach((span) => {
        span.style.opacity = "1";
      });
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const isMobile = window.innerWidth <= 640;
      const start = vh * (isMobile ? 0.94 : 0.9);
      const end = vh * (isMobile ? 0.52 : 0.36);
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const total = spans.length;

      for (let i = 0; i < total; i++) {
        const wordPos = i / total;
        const local = Math.min(1, Math.max(0, (progress - wordPos * 0.78) / 0.22));
        spans[i].style.opacity = (0.28 + local * 0.72).toFixed(3);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="manifesto" className={styles.section}>
      <div className={styles.frame}>
        <div className={styles.grid}>
          <div className={styles.rail}>
            <p className={styles.eyebrow}>03 — The Manifesto</p>
            <p className={styles.railNote}>
              Conversion isn&apos;t a trick of buttons and colours. It&apos;s what happens when a
              visitor reads themselves into your story and decides, quietly, that you understand
              them.
            </p>
          </div>

          <div className={styles.content}>
            <h2 className={styles.srOnly}>
              Most sites are built. The best ones are written.
            </h2>
            <p ref={statementRef} className={styles.statement} aria-label={statementSegments.map((s) => s.text).join(" ")}>
              {words.map((item, idx) => (
                <span
                  key={idx}
                  data-reveal-word="1"
                  className={item.accent ? styles.wordAccent : styles.word}
                >
                  {item.word}
                  {idx < words.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </p>

            <div className={styles.quoteBlock}>
              <p className={styles.quote}>Design is the typography of trust.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
