import { tocItems } from "@/lib/projects";
import styles from "./TocRail.module.css";

export default function TocRail({ active }: { active: string }) {
  return (
    <nav className={styles.rail}>
      <span className={styles.title}>On this page</span>
      {tocItems.map((t) => {
        const isActive = t.id === active;
        return (
          <a
            key={t.id}
            href={`#${t.id}`}
            className={styles.item}
            style={{ opacity: isActive ? 1 : 0.6 }}
          >
            <span
              className={styles.num}
              style={{ color: isActive ? "var(--accent)" : "#6B6A5F" }}
            >
              {t.num}
            </span>
            <span
              className={styles.label}
              style={{
                color: isActive ? "var(--accent)" : "#6B6A5F",
                fontWeight: isActive ? 700 : 500,
              }}
            >
              {t.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
