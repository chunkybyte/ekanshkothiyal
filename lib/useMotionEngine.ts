"use client";

import { useEffect, type RefObject } from "react";

interface ShapeState {
  el: HTMLElement;
  section: HTMLElement | null;
  speed: number;
  cx: number;
  cy: number;
  r: number;
  secCy: number;
  mox: number;
  moy: number;
  lastTx: number;
  lastTy: number;
}

interface TiltState {
  el: HTMLElement;
  wrap: ShapeState | null;
  amt: number;
  base: number;
  rx: number;
  ry: number;
  lastRx: number;
  lastRy: number;
}

const PUSH = 30;
const EASE = 0.1;
const POS_EPS = 0.05;
const ROT_EPS = 0.02;
const OFF_SCREEN = -99999;

export function useMotionEngine(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const root = rootRef.current || document.documentElement;
    const shapeEls = Array.from(root.querySelectorAll<HTMLElement>("[data-parallax]"));
    const tiltEls = Array.from(root.querySelectorAll<HTMLElement>("[data-tilt]"));

    if (!shapeEls.length && !tiltEls.length) return;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const coarseQuery = window.matchMedia?.("(pointer: coarse)");

    let disposed = false;
    let activeCleanup: (() => void) | null = null;

    const resetTransforms = () => {
      for (const el of shapeEls) {
        el.style.transform = "";
      }
      for (const el of tiltEls) {
        el.style.transform = "";
      }
    };

    const startEngine = () => {
      if (activeCleanup || disposed) return;

      const shapeMap = new Map<HTMLElement, ShapeState>();
      const shapes: ShapeState[] = shapeEls.map((el) => {
        const state: ShapeState = {
          el,
          section: el.closest("section") || el.parentElement,
          speed: parseFloat(el.dataset.speed || "0"),
          cx: 0,
          cy: 0,
          r: 155,
          secCy: 0,
          mox: 0,
          moy: 0,
          lastTx: Number.NaN,
          lastTy: Number.NaN,
        };
        shapeMap.set(el, state);
        return state;
      });

      const tilts: TiltState[] = tiltEls.map((el) => {
        const wrapEl = el.closest<HTMLElement>("[data-parallax]");
        const base = parseFloat(el.dataset.basetilt || "0");
        return {
          el,
          wrap: wrapEl ? (shapeMap.get(wrapEl) ?? null) : null,
          amt: parseFloat(el.dataset.tilt || "0"),
          base,
          rx: base,
          ry: 0,
          lastRx: Number.NaN,
          lastRy: Number.NaN,
        };
      });

      let mouseX = OFF_SCREEN;
      let mouseY = OFF_SCREEN;
      let pointerEnabled = !(coarseQuery?.matches ?? false);
      let raf = 0;
      let running = false;

      const measure = () => {
        const sx = window.scrollX || 0;
        const sy = window.scrollY || 0;
        for (const s of shapes) {
          const prev = s.el.style.transform;
          s.el.style.transform = "none";
          const rect = s.el.getBoundingClientRect();
          s.el.style.transform = prev;

          s.cx = rect.left + sx + rect.width / 2;
          s.cy = rect.top + sy + rect.height / 2;
          s.r = Math.max(155, Math.max(rect.width, rect.height) * 1.45);

          if (s.section) {
            const secRect = s.section.getBoundingClientRect();
            s.secCy = secRect.top + sy + secRect.height / 2;
          } else {
            s.secCy = s.cy;
          }
        }
      };

      const computeBaseTy = (s: ShapeState, sy: number, vh: number) => {
        const viewCy = sy + vh / 2;
        const rel = viewCy - s.secCy;
        return rel * s.speed;
      };

      const step = () => {
        raf = 0;
        if (disposed) {
          running = false;
          return;
        }

        const sx = window.scrollX || 0;
        const sy = window.scrollY || 0;
        const vh = window.innerHeight || 1;
        let needsAnotherFrame = false;

        for (const s of shapes) {
          const baseTy = computeBaseTy(s, sy, vh);
          let tox = 0;
          let toy = 0;

          if (pointerEnabled && mouseX > OFF_SCREEN / 2) {
            const cx = s.cx - sx;
            const cy = s.cy - sy + baseTy;
            const dx = mouseX - cx;
            const dy = mouseY - cy;
            const dist = Math.hypot(dx, dy);
            if (dist < s.r) {
              const f = 1 - dist / s.r;
              const inv = dist > 0.5 ? 1 / dist : 0;
              tox = -dx * inv * f * PUSH;
              toy = -dy * inv * f * PUSH;
            }
          }

          const nextMox = s.mox + (tox - s.mox) * EASE;
          const nextMoy = s.moy + (toy - s.moy) * EASE;
          if (Math.abs(tox - nextMox) > POS_EPS || Math.abs(toy - nextMoy) > POS_EPS) {
            s.mox = nextMox;
            s.moy = nextMoy;
            needsAnotherFrame = true;
          } else {
            s.mox = tox;
            s.moy = toy;
          }

          const tx = Number(s.mox.toFixed(2));
          const ty = Number((baseTy + s.moy).toFixed(2));
          if (tx !== s.lastTx || ty !== s.lastTy) {
            s.lastTx = tx;
            s.lastTy = ty;
            s.el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
          }
        }

        for (const t of tilts) {
          let trx = t.base;
          let tryy = 0;

          if (pointerEnabled && mouseX > OFF_SCREEN / 2 && t.wrap) {
            const R = t.wrap.r * 1.6;
            const baseTy = computeBaseTy(t.wrap, sy, vh);
            const cx = t.wrap.cx - sx;
            const cy = t.wrap.cy - sy + baseTy;
            const dx = mouseX - cx;
            const dy = mouseY - cy;
            const dist = Math.hypot(dx, dy);
            if (dist < R) {
              const f = 1 - dist / R;
              trx = t.base - (dy / R) * t.amt * 2 * f;
              tryy = (dx / R) * t.amt * 2 * f;
            }
          }

          const nextRx = t.rx + (trx - t.rx) * EASE;
          const nextRy = t.ry + (tryy - t.ry) * EASE;
          if (Math.abs(trx - nextRx) > ROT_EPS || Math.abs(tryy - nextRy) > ROT_EPS) {
            t.rx = nextRx;
            t.ry = nextRy;
            needsAnotherFrame = true;
          } else {
            t.rx = trx;
            t.ry = tryy;
          }

          const rx = Number(t.rx.toFixed(2));
          const ry = Number(t.ry.toFixed(2));
          if (rx !== t.lastRx || ry !== t.lastRy) {
            t.lastRx = rx;
            t.lastRy = ry;
            t.el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
          }
        }

        if (needsAnotherFrame) {
          raf = requestAnimationFrame(step);
        } else {
          running = false;
        }
      };

      const wake = () => {
        if (running || disposed) return;
        running = true;
        raf = requestAnimationFrame(step);
      };

      const onScroll = () => wake();

      const onMouseMove = (e: MouseEvent) => {
        if (!pointerEnabled) return;
        mouseX = e.clientX;
        mouseY = e.clientY;
        wake();
      };

      const onPointerReset = () => {
        if (mouseX === OFF_SCREEN && mouseY === OFF_SCREEN) return;
        mouseX = OFF_SCREEN;
        mouseY = OFF_SCREEN;
        wake();
      };

      const onResize = () => {
        measure();
        wake();
      };

      const onCoarseChange = (e: MediaQueryListEvent) => {
        pointerEnabled = !e.matches;
        if (!pointerEnabled) {
          onPointerReset();
        }
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      document.addEventListener("mouseleave", onPointerReset);
      window.addEventListener("blur", onPointerReset);
      coarseQuery?.addEventListener("change", onCoarseChange);

      let resizeObserver: ResizeObserver | null = null;
      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(() => {
          measure();
          wake();
        });
        resizeObserver.observe(root);
      }

      document.fonts?.ready.then(() => {
        if (!disposed && activeCleanup) {
          measure();
          wake();
        }
      });

      measure();
      wake();

      activeCleanup = () => {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        running = false;
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseleave", onPointerReset);
        window.removeEventListener("blur", onPointerReset);
        coarseQuery?.removeEventListener("change", onCoarseChange);
        resizeObserver?.disconnect();
        resetTransforms();
      };
    };

    const stopEngine = () => {
      if (activeCleanup) {
        activeCleanup();
        activeCleanup = null;
      } else {
        resetTransforms();
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        stopEngine();
      } else {
        startEngine();
      }
    };

    motionQuery?.addEventListener("change", onMotionChange);

    if (!(motionQuery?.matches ?? false)) {
      startEngine();
    } else {
      resetTransforms();
    }

    return () => {
      disposed = true;
      motionQuery?.removeEventListener("change", onMotionChange);
      stopEngine();
    };
  }, [rootRef]);
}
