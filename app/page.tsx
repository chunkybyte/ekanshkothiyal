"use client";

import { useRef, useState } from "react";
import Splash from "@/components/Splash";
import Header from "@/components/Header";
import TocRail from "@/components/TocRail";
import Footer from "@/components/Footer";
import ProjectModal from "@/components/ProjectModal";
import Hero from "@/components/sections/Hero";
import Credentials from "@/components/sections/Credentials";
import Manifesto from "@/components/sections/Manifesto";
import Method from "@/components/sections/Method";
import Work from "@/components/sections/Work";
import FoundByAI from "@/components/sections/FoundByAI";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import { useScrollSpy } from "@/lib/useScrollSpy";
import { useMotionEngine } from "@/lib/useMotionEngine";
import { projects, tocItems, type ProjectId } from "@/lib/projects";

const sectionIds = tocItems.map((t) => t.id);

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const active = useScrollSpy(sectionIds, "premise");
  const [openProject, setOpenProject] = useState<ProjectId | null>(null);

  useMotionEngine(rootRef);

  return (
    <div
      ref={rootRef}
      style={{
        background: "#FFFFFF",
        color: "#23262B",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      <Splash />
      <Header />
      <TocRail active={active} />

      <Hero />
      <Credentials />
      <Manifesto />
      <Method />
      <Work onOpenProject={setOpenProject} />
      <FoundByAI />
      <About />
      <Contact />

      <Footer />

      {openProject && (
        <ProjectModal project={projects[openProject]} onClose={() => setOpenProject(null)} />
      )}
    </div>
  );
}
