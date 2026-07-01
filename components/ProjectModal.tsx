"use client";

import { useEffect } from "react";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import styles from "./ProjectModal.module.css";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button aria-label="Close" className={styles.closeBtn} onClick={onClose}>
          ✕
        </button>

        {project.image && (
          <div className={styles.heroImage}>
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="880px"
              className={styles.heroImg}
            />
            <div className={styles.heroGradient} />
          </div>
        )}

        <div className={styles.body}>
          <span className={styles.tag}>{project.tag}</span>
          <h2 className={styles.title}>{project.title}</h2>
          <p className={styles.tagline}>{project.tagline}</p>

          <div className={styles.scenes}>
            {project.scenes.map((sc, i) => (
              <div className={styles.scene} key={`${sc.label}-${i}`}>
                <p className={styles.sceneLabel}>{sc.label}</p>
                <p className={styles.sceneDesc}>{sc.desc}</p>
              </div>
            ))}
          </div>

          <div className={styles.storyGrid}>
            <div>
              <p className={styles.storyLabel}>The problem</p>
              <p className={styles.storyText}>{project.problem}</p>
            </div>
            <div>
              <p className={styles.storyLabel}>The solution</p>
              <p className={styles.storyText}>{project.solution}</p>
            </div>
          </div>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener"
              className={styles.liveLink}
            >
              Visit live site →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
