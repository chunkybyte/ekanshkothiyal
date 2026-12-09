"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import styles from "./ProjectModal.module.css";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const titleId = useId();
  const descId = useId();
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const pointerDownOnBackdrop = useRef(false);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    window.dispatchEvent(new Event("lenis:stop"));
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    closeBtnRef.current?.focus();

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.dispatchEvent(new Event("lenis:start"));
      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus();
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (!focusables.length) {
          e.preventDefault();
          modalRef.current.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !modalRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !modalRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className={styles.overlay}
      data-lenis-prevent
      onMouseDown={(e) => {
        pointerDownOnBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && pointerDownOnBackdrop.current) {
          onClose();
        }
        pointerDownOnBackdrop.current = false;
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        tabIndex={-1}
        className={project.portrait ? `${styles.modal} ${styles.modalPortrait}` : styles.modal}
      >
        <button
          ref={closeBtnRef}
          type="button"
          aria-label="Close project details"
          className={styles.closeBtn}
          onClick={onClose}
        >
          ✕
        </button>

        {project.image && (
          <div className={project.portrait ? styles.portraitImage : styles.heroImage}>
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes={project.portrait ? "(max-width: 760px) 100vw, 340px" : "(max-width: 912px) 100vw, 880px"}
              className={styles.heroImg}
            />
            <div className={styles.heroGradient} />
          </div>
        )}

        <div className={styles.body}>
          <span className={styles.tag}>{project.tag}</span>
          <h2 id={titleId} className={styles.title}>
            {project.title}
          </h2>
          <p id={descId} className={styles.tagline}>
            {project.tagline}
          </p>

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

          <div className={styles.modalActions}>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.liveLink}
              >
                Visit live site →
              </a>
            )}
            <button type="button" className={styles.bottomCloseBtn} onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
