"use client";

import { useRef, type ReactNode } from "react";
import { useMotionEngine } from "@/lib/useMotionEngine";

export default function MotionShell({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotionEngine(rootRef);

  return (
    <div ref={rootRef} className="page-shell">
      {children}
    </div>
  );
}
