import MotionShell from "@/components/MotionShell";
import Splash from "@/components/Splash";
import Header from "@/components/Header";
import TocRail from "@/components/TocRail";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Credentials from "@/components/sections/Credentials";
import Manifesto from "@/components/sections/Manifesto";
import Method from "@/components/sections/Method";
import Work from "@/components/sections/Work";
import FoundByAI from "@/components/sections/FoundByAI";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <MotionShell>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Splash />
      <Header />
      <TocRail />

      <main id="main-content">
        <Hero />
        <Credentials />
        <Manifesto />
        <Method />
        <Work />
        <FoundByAI />
        <About />
        <Contact />
      </main>

      <Footer />
    </MotionShell>
  );
}
