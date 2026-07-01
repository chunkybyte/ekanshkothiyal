"use client";

import { useEffect, type RefObject } from "react";

interface ShapeEl extends HTMLElement {
  _cx?: number;
  _cy?: number;
  _r?: number;
  _mox?: number;
  _moy?: number;
}

interface TiltEl extends HTMLElement {
  _rx?: number;
  _ry?: number;
}

const PUSH = 30;
const EASE = 0.1;

export function useMotionEngine(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const reduce = !!(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    if (reduce) return;

    const root = rootRef.current || document;
    const shapes = Array.from(root.querySelectorAll<ShapeEl>("[data-parallax]"));
    const tilts = Array.from(root.querySelectorAll<TiltEl>("[data-tilt]"));
    const tiltWrap = tilts.map((t) => t.closest<ShapeEl>("[data-parallax]"));

    if (!shapes.length) return;

    let mouseX = -99999;
    let mouseY = -99999;
    let raf = 0;

    const onMouse = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const measure = () => {
      const sx = window.scrollX || 0;
      const sy = window.scrollY || 0;
      for (const el of shapes) {
        const prev = el.style.transform;
        el.style.transform = "none";
        const r = el.getBoundingClientRect();
        el.style.transform = prev;
        el._cx = r.left + sx + r.width / 2;
        el._cy = r.top + sy + r.height / 2;
        el._r = Math.max(155, Math.max(r.width, r.height) * 1.45);
      }
    };

    const loop = () => {
      const sx = window.scrollX || 0;
      const sy = window.scrollY || window.pageYOffset || 0;

      for (const el of shapes) {
        const sp = parseFloat(el.dataset.speed || "0");
        const baseTy = sy * sp;
        let tox = 0;
        let toy = 0;
        if (el._cx != null) {
          const cx = el._cx - sx;
          const cy = el._cy! - sy + baseTy;
          const dx = mouseX - cx;
          const dy = mouseY - cy;
          const dist = Math.hypot(dx, dy);
          if (dist < el._r!) {
            const f = 1 - dist / el._r!;
            const inv = dist > 0.5 ? 1 / dist : 0;
            tox = -dx * inv * f * PUSH;
            toy = -dy * inv * f * PUSH;
          }
        }
        el._mox = (el._mox || 0) + (tox - (el._mox || 0)) * EASE;
        el._moy = (el._moy || 0) + (toy - (el._moy || 0)) * EASE;
        el.style.transform = `translate3d(${el._mox.toFixed(2)}px, ${(baseTy + el._moy).toFixed(2)}px, 0)`;
      }

      for (let i = 0; i < tilts.length; i++) {
        const el = tilts[i];
        const wrap = tiltWrap[i];
        const amt = parseFloat(el.dataset.tilt || "0");
        const base = parseFloat(el.dataset.basetilt || "0");
        let trx = base;
        let tryy = 0;
        if (wrap && wrap._cx != null) {
          const R = wrap._r! * 1.6;
          const cx = wrap._cx - sx;
          const cy = wrap._cy! - sy + sy * parseFloat(wrap.dataset.speed || "0");
          const dx = mouseX - cx;
          const dy = mouseY - cy;
          const dist = Math.hypot(dx, dy);
          if (dist < R) {
            const f = 1 - dist / R;
            trx = base - (dy / R) * amt * 2 * f;
            tryy = (dx / R) * amt * 2 * f;
          }
        }
        const tiltEl = el as TiltEl;
        const crx = tiltEl._rx == null ? base : tiltEl._rx;
        tiltEl._rx = crx + (trx - crx) * EASE;
        tiltEl._ry = (tiltEl._ry || 0) + (tryy - (tiltEl._ry || 0)) * EASE;
        el.style.transform = `rotateX(${tiltEl._rx.toFixed(2)}deg) rotateY(${tiltEl._ry.toFixed(2)}deg)`;
      }

      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMouse, { passive: true });
    measure();
    const onResize = () => measure();
    window.addEventListener("resize", onResize, { passive: true });
    const t1 = setTimeout(measure, 500);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      clearTimeout(t1);
      cancelAnimationFrame(raf);
    };
  }, [rootRef]);
}
