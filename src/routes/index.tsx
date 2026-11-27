import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { DisciplineId } from "@/data/disciplines";
import type { ProjectCaseStudy } from "@/data/projects";
import { HeroSection } from "@/components/codex/HeroSection";
import { CollectionSection } from "@/components/codex/CollectionSection";
import { SelectedWorksSection } from "@/components/codex/SelectedWorksSection";
import { AboutAndProcessSection } from "@/components/codex/AboutAndProcessSection";
import { ChronicleAndContactSection } from "@/components/codex/ChronicleAndContactSection";
import { CaseStudyModal } from "@/components/codex/CaseStudyModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Julie Ibarra — Multimedia Engineer & Creative Technologist" },
      {
        name: "description",
        content:
          "Beyond the boundaries of a single medium. Interactive digital codex and creative portfolio of Julie Ibarra across UX/UI, creative development, immersive experiences, motion, visual design, and AI.",
      },
      {
        property: "og:title",
        content: "Julie Ibarra — Multimedia Engineer & Creative Technologist",
      },
      {
        property: "og:description",
        content:
          "Interactive editorial portfolio showcasing digital experiences, creative development, interactive games, motion graphics, art direction and creative technology.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineId | "all">("all");
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  const handleSelectDisciplineFromCollection = (id: DisciplineId) => {
    setActiveDiscipline(id);
    document.getElementById("works")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="min-h-screen bg-parchment text-ink"
    >
      <HeroSection />
      <CollectionSection onSelectDiscipline={handleSelectDisciplineFromCollection} />
      <SelectedWorksSection
        activeDiscipline={activeDiscipline}
        onChangeDiscipline={setActiveDiscipline}
        onOpenCaseStudy={setSelectedProject}
      />
      <AboutAndProcessSection />
      <ChronicleAndContactSection />
      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </motion.div>
  );
}
