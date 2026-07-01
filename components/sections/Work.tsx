import Image from "next/image";
import { projects, type ProjectId } from "@/lib/projects";
import { WorkShapes } from "@/components/DecorShapes";
import styles from "./Work.module.css";

const cards: { id: ProjectId; badge: "dark" | "accent"; description: string }[] = [
  {
    id: "apparel",
    badge: "dark",
    description:
      "Bringing European luxury to India — making a ₹25–35K price feel inevitable in a fast-fashion market surging 30–40% a year.",
  },
  {
    id: "maklaw",
    badge: "accent",
    description:
      "Building trust in legal practice — a persona-aware site that drops bounce while staying inside the ethics of law.",
  },
  {
    id: "forma",
    badge: "dark",
    description:
      "A premium object-and-interior store experience — a study in restraint, craft, and quiet confidence.",
  },
];

export default function Work({ onOpenProject }: { onOpenProject: (id: ProjectId) => void }) {
  return (
    <section id="work" className={styles.section}>
      <WorkShapes />
      <div className={styles.inner}>
        <p className={styles.eyebrow}>05 — Selected Work</p>
        <h2 className={styles.headline}>
          A few stories, <em>retold.</em>
        </h2>
        <p className={styles.lede}>
          Live sites and personal projects. Step inside any one to see the design idea behind it.
        </p>

        <div className={styles.grid}>
          {cards.map((card) => {
            const project = projects[card.id];
            return (
              <article
                key={card.id}
                role="button"
                tabIndex={0}
                onClick={() => onOpenProject(card.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenProject(card.id);
                  }
                }}
                className={styles.card}
              >
                <div className={styles.imageWrap}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1120px) 50vw, 360px"
                    className={styles.image}
                  />
                  <span className={card.badge === "accent" ? styles.badgeAccent : styles.badge}>
                    {project.tag}
                  </span>
                </div>
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardText}>{card.description}</p>
                  <span className={styles.cardLink}>Read the story →</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
