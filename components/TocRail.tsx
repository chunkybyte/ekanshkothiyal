"use client";

import { tocItems } from "@/lib/projects";
import { useScrollSpy } from "@/lib/useScrollSpy";
import styles from "./TocRail.module.css";

const sectionIds = tocItems.map((t) => t.id);

export default function TocRail() {
  const active = useScrollSpy(sectionIds, "premise");

  return (
    <nav className={styles.rail} aria-label="On this page">
      <span className={styles.title}>On this page</span>
      {tocItems.map((t) => {
        const isActive = t.id === active;
        return (
          <a
            key={t.id}
            href={`#${t.id}`}
            aria-current={isActive ? "location" : undefined}
            className={isActive ? styles.itemActive : styles.item}
          >
            <span className={styles.num}>{t.num}</span>
            <span className={styles.label}>{t.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
