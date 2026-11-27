import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Film } from "lucide-react";
import codexAiPlate from "@/assets/codex-ai-plate.png";
import { DISCIPLINES, DISCIPLINE_MAP, type DisciplineId } from "@/data/disciplines";
import { getProjectsByDiscipline, PROJECTS, type ProjectCaseStudy } from "@/data/projects";
import { FourPointStar, SectionHeading } from "./CodexOrnaments";

interface SelectedWorksSectionProps {
  activeDiscipline: DisciplineId | "all";
  onChangeDiscipline: (id: DisciplineId | "all") => void;
  onOpenCaseStudy: (project: ProjectCaseStudy) => void;
}

export function SelectedWorksSection({
  activeDiscipline,
  onChangeDiscipline,
  onOpenCaseStudy,
}: SelectedWorksSectionProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const featured = PROJECTS.filter((p) => p.featured);
  const filtered = getProjectsByDiscipline(activeDiscipline);

  const scrollRail = (direction: -1 | 1) => {
    if (!railRef.current) return;
    const offset = Math.min(railRef.current.clientWidth * 0.78, 520);
    railRef.current.scrollBy({ left: direction * offset, behavior: "smooth" });
  };

  return (
    <section id="works" className="scroll-mt-16 border-t codex-hairline bg-parchment py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          chapter="02"
          label="Selected Works"
          title="Editorial Plates &amp; Case Studies"
          subtitle="Featured projects presented as living case studies. Every work preserves its verified title, summary and live link from the archive, with clear annotations where extended case-study notes remain to be filled."
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll featured gallery left"
                className="flex size-10 items-center justify-center border codex-hairline bg-ivory text-ink transition-colors hover:border-burgundy hover:text-burgundy"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll featured gallery right"
                className="flex size-10 items-center justify-center border codex-hairline bg-ivory text-ink transition-colors hover:border-burgundy hover:text-burgundy"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          }
        />

        {/* Horizontal scrolling editorial gallery */}
        <div className="mb-16">
          <div className="mb-4 flex items-center justify-between">
            <span className="codex-label text-burgundy">Curated Exhibition Rail · Swipe or Scroll</span>
            <span className="codex-label text-ink-muted">{featured.length} Featured Plates</span>
          </div>
          <div
            ref={railRef}
            className="codex-scrollbar-hidden -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8"
          >
            {featured.map((project, index) => {
              const disc = DISCIPLINE_MAP[project.primaryDiscipline];
              return (
                <article
                  key={project.slug}
                  onClick={() => onOpenCaseStudy(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenCaseStudy(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  data-cursor="STUDY"
                  className="group w-[84vw] shrink-0 snap-start border codex-hairline bg-ivory transition-all duration-300 hover:border-burgundy/60 hover:codex-shadow-folio focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy sm:w-[420px] lg:w-[460px]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b codex-hairline bg-parchment-deep">
                    <img
                      src={project.coverImage || codexAiPlate}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/70 via-ink/25 to-transparent px-4 py-3 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="codex-label">Open Case Study</span>
                      <ArrowUpRight className="size-4" />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between codex-label text-burgundy">
                      <span>
                        Plate {String(index + 1).padStart(2, "0")} · {disc.shortTitle}
                      </span>
                      <span className="text-ink-muted">{project.yearIsPlaceholder ? "Archive" : project.year}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-medium text-ink transition-colors group-hover:text-burgundy sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                      {project.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Filterable full archive */}
        <div className="border-t codex-hairline pt-12">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="codex-label text-burgundy">Complete Archive · Filter by Discipline</span>
              <h3 className="mt-1 font-display text-3xl font-medium text-ink sm:text-4xl">
                {activeDiscipline === "all"
                  ? "All Catalogued Works"
                  : `${DISCIPLINE_MAP[activeDiscipline].number} — ${DISCIPLINE_MAP[activeDiscipline].title}`}
              </h3>
            </div>

            <div role="tablist" aria-label="Filter projects by discipline" className="flex flex-wrap gap-2">
              <button
                type="button"
                role="tab"
                aria-selected={activeDiscipline === "all"}
                onClick={() => onChangeDiscipline("all")}
                className={`border px-3.5 py-2 codex-label transition-colors ${
                  activeDiscipline === "all"
                    ? "border-burgundy bg-burgundy text-primary-foreground"
                    : "codex-hairline bg-ivory text-ink-muted hover:border-burgundy hover:text-ink"
                }`}
              >
                All ({PROJECTS.filter((p) => !p.isPlaceholderEntry).length})
              </button>
              {DISCIPLINES.map((discipline) => {
                const isSelected = activeDiscipline === discipline.id;
                const count = getProjectsByDiscipline(discipline.id).filter(
                  (p) => !p.isPlaceholderEntry,
                ).length;
                return (
                  <button
                    key={discipline.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onChangeDiscipline(discipline.id)}
                    className={`border px-3.5 py-2 codex-label transition-colors ${
                      isSelected
                        ? "border-burgundy bg-burgundy text-primary-foreground"
                        : "codex-hairline bg-ivory text-ink-muted hover:border-burgundy hover:text-ink"
                    }`}
                  >
                    {discipline.number} {discipline.shortTitle} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => {
                const disc = DISCIPLINE_MAP[project.primaryDiscipline];
                const isMotion = project.primaryDiscipline === "motion-moving-image";
                return (
                  <motion.article
                    layout
                    key={project.slug}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className={`group flex flex-col justify-between border bg-ivory transition-all duration-300 hover:border-burgundy/70 hover:codex-shadow-folio ${
                      project.isPlaceholderEntry ? "border-dashed border-burgundy/45" : "codex-hairline"
                    }`}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(project)}
                        data-cursor="VIEW"
                        className="relative block aspect-[16/10] w-full overflow-hidden border-b codex-hairline bg-parchment-deep text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                      >
                        <img
                          src={project.coverImage || codexAiPlate}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        {isMotion ? (
                          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 border border-ivory/30 bg-ink/80 px-2.5 py-1 codex-label text-ivory">
                            <Film className="size-3" />
                            <span>Reel</span>
                          </span>
                        ) : null}
                        {project.isPlaceholderEntry ? (
                          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 border border-burgundy/40 bg-ivory/95 px-2.5 py-1 codex-label text-burgundy">
                            <FourPointStar className="size-2.5" />
                            <span>Placeholder Slot</span>
                          </span>
                        ) : null}
                      </button>

                      <div className="p-6">
                        <div className="flex items-center justify-between codex-label text-burgundy">
                          <span>
                            {disc.number} · {disc.shortTitle}
                          </span>
                          {!project.yearIsPlaceholder ? (
                            <span className="text-ink-muted">{project.year}</span>
                          ) : null}
                        </div>

                        <h4 className="mt-2 font-display text-2xl font-medium leading-snug text-ink">
                          <button
                            type="button"
                            onClick={() => onOpenCaseStudy(project)}
                            className="text-left transition-colors hover:text-burgundy focus-visible:outline-none focus-visible:underline"
                          >
                            {project.title}
                          </button>
                        </h4>

                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.summary}</p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="border codex-hairline bg-parchment/70 px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t codex-hairline px-6 py-3.5">
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(project)}
                        className="inline-flex items-center gap-1.5 codex-label text-burgundy transition-colors hover:text-burgundy-deep"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="size-3.5" />
                      </button>

                      <div className="flex items-center gap-3">
                        <Link
                          to="/work/$slug"
                          params={{ slug: project.slug }}
                          className="codex-label text-ink-muted transition-colors hover:text-ink"
                        >
                          Folio
                        </Link>
                        {project.externalUrl ? (
                          <a
                            href={project.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} externally`}
                            className="text-ink-muted transition-colors hover:text-burgundy"
                          >
                            <ExternalLink className="size-3.5" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}