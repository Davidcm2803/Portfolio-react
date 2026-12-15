import { useEffect } from "react";
import Lenis from "lenis";
import { AboutMe } from "../../components/AboutMe";
import { ContactSection } from "../../components/ContactSection";
import { Footer } from "../../components/Footer";
import { HeroSection } from "../../components/HeroSection";
import { MySkill } from "../../components/Myskills";
import { Navbar } from "../../components/Navbar";
import { ProjectsSection } from "../../components/ProjectsSection";
import { StarBackground } from "@/components/StarBackground";

export const Home = () => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -40 });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-clip">
      <StarBackground />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutMe />
        <MySkill />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};
