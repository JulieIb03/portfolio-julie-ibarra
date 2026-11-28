import { useCallback, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AboutAndProcessSection } from "@/components/codex/AboutAndProcessSection";
import { CaseStudyModal } from "@/components/codex/CaseStudyModal";
import { ContactSection, ExperienceSection } from "@/components/codex/ChronicleAndContactSection";
import { HeroSection } from "@/components/codex/HeroSection";
import { SelectedWorksSection } from "@/components/codex/SelectedWorksSection";
import type { ProjectCaseStudy } from "@/data/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Julie Ibarra — Multimedia Engineer & Creative Technologist" },
      {
        name: "description",
        content:
          "Explore Julie Ibarra’s work across digital experiences, creative development, interactive media, motion, visual design and creative technology.",
      },
      { property: "og:title", content: "Julie Ibarra — Multimedia Engineer" },
      {
        property: "og:description",
        content: "I design, develop and create digital experiences where technology meets visual storytelling.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content:
          "https://portfolio-julie-ibarra.lovable.app/__l5e/assets-v1/9c3b1655-7882-45ea-959d-457af9bf5e2c/JulieIbarra.png",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content:
          "https://portfolio-julie-ibarra.lovable.app/__l5e/assets-v1/9c3b1655-7882-45ea-959d-457af9bf5e2c/JulieIbarra.png",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const openCaseStudy = useCallback((project: ProjectCaseStudy, trigger?: HTMLElement) => {
    lastTriggerRef.current = trigger ?? (document.activeElement as HTMLElement | null);
    setSelectedProject(project);
  }, []);

  const closeCaseStudy = useCallback(() => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
  }, []);

  return (
    <main className="flex-1 bg-background">
      <HeroSection />
      <AboutAndProcessSection />
      <SelectedWorksSection onOpenCaseStudy={openCaseStudy} />
      <ExperienceSection />
      <ContactSection />
      <CaseStudyModal project={selectedProject} onClose={closeCaseStudy} />
    </main>
  );
}
