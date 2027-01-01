import { useEffect, useState } from "react";
import { NAV_ITEMS } from "./data/portfolio";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProjectSection } from "./components/ProjectSection";
import { Skills } from "./components/Skills";
import { Credentials } from "./components/Credentials";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export function App() {
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScroll = () => {
      // Clear highlight when near the very top (hero)
      if (window.scrollY < 160) {
        setActiveSection("");
        return;
      }

      // Highlight contact when scrolled near bottom
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      const probe = window.scrollY + 140;
      let current = "";
      for (const el of elements) {
        if (el.offsetTop <= probe) {
          current = el.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen text-[#231B15]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[8px] focus:bg-[#7C4A27] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FFFFFF]"
      >
        Skip to content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <ProjectSection />
        <Skills />
        <Credentials />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
