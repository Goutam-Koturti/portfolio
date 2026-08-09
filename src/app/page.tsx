"use client";

import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/sections/Hero";
import { AboutSection } from "@/sections/About";
import { SkillsSection } from "@/sections/Skills";
import { ProjectsSection } from "@/sections/Projects";
import { ExperienceSection } from "@/sections/Experience";
import { TestimonialsSection } from "@/sections/Testimonials";
import { ContactLinksSection } from "@/sections/ContactLinks";
import { Footer } from "@/sections/Footer";

export default function Home() {
  useEffect(() => {
    // Smooth scroll behavior using CSS
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <main className="relative w-full min-h-screen bg-black overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ContactLinksSection />
      <Footer />
    </main>
  );
}
