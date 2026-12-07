import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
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
    <div className="page-shell">
      <SmoothScroll />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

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
    </div>
  );
}
