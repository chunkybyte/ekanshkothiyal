"use client";

import { useEffect, useState } from "react";

export function useScrollSpy(ids: readonly string[], defaultId: string) {
  const [active, setActive] = useState(defaultId);

  useEffect(() => {
    if (typeof window === "undefined" || !ids.length) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const elements = ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      if (!elements.length) return;

      const scrollY = window.scrollY || 0;
      const viewportH = window.innerHeight || 0;
      const docHeight = document.documentElement.scrollHeight;

      // Always activate the first section (#premise) at the very top
      if (scrollY <= 12) {
        setActive(elements[0].id);
        return;
      }

      // Always activate the last section (#contact) when scrolled to the bottom
      if (scrollY + viewportH >= docHeight - 4) {
        setActive(elements[elements.length - 1].id);
        return;
      }

      // Activate the last section whose top has crossed the upper-middle threshold
      const threshold = Math.min(viewportH * 0.4, 260);
      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= threshold) {
          current = el.id;
        } else {
          break;
        }
      }
      setActive(current);
    };

    const schedule = () => {
      if (!raf) {
        raf = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    document.fonts?.ready.then(schedule);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids]);

  return active;
}
