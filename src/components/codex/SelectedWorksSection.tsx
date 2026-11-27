import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play, Plus } from "lucide-react";
import { DISCIPLINES, type DisciplineId } from "@/data/disciplines";
import { localizeCategory } from "@/data/category-translations";
import {
  getProjectsByPrimaryCategory,
  type ProjectCaseStudy,
  type ProjectMediaItem,
} from "@/data/projects";
import { localizeProject } from "@/data/project-translations";
import { useLanguage } from "@/i18n/LanguageProvider";
import { toggleSingleOpen } from "@/lib/accordion";
import { SectionHeading } from "./CodexOrnaments";

interface SelectedWorksSectionProps {
  onOpenCaseStudy: (project: ProjectCaseStudy, trigger?: HTMLElement) => void;
}

export function SelectedWorksSection({ onOpenCaseStudy }: SelectedWorksSectionProps) {
  const { language, t } = useLanguage();
  const [openCategory, setOpenCategory] = useState<DisciplineId | null>(null);

  return (
    <section id="works" className="scroll-mt-20 border-b border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          chapter={t.work.number}
          label={t.work.eyebrow}
          title={t.work.title}
          subtitle={t.work.subtitle}
        />

        <div className="border-t border-border">
          {DISCIPLINES.map((baseCategory, index) => {
            const category = localizeCategory(baseCategory, language);
            const projects = getProjectsByPrimaryCategory(baseCategory.id);
            const verifiedCount = projects.filter((project) => !project.isPlaceholderEntry).length;
            const isOpen = openCategory === baseCategory.id;

            return (
              <article key={category.id} className="border-b border-border">
                <button
                  type="button"
                  id={`category-trigger-${category.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`category-panel-${category.id}`}
                  onClick={() => setOpenCategory((current) => toggleSingleOpen(current, category.id))}
                  className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left sm:grid-cols-[56px_1fr_auto_auto] sm:gap-6 sm:py-8"
                >
                  <span className="site-label text-text-secondary">{category.number}</span>
                  <span className="min-w-0">
                    <span className="flex items-center justify-between gap-4">
                      <span className="block text-xl font-bold leading-tight tracking-[-0.035em] text-text-primary transition-colors group-hover:text-text-secondary sm:text-3xl lg:text-4xl">
                        {category.title}
                      </span>
                      <CategoryMark index={index} />
                    </span>
                    <span className="mt-2 hidden max-w-2xl text-sm leading-relaxed text-text-secondary md:block">
                      {category.summary}
                    </span>
                  </span>
                  <span className="hidden whitespace-nowrap text-sm font-medium text-text-secondary sm:block">
                    {verifiedCount} {verifiedCount === 1 ? t.work.projectSingular : t.work.projectPlural}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className={`flex size-10 items-center justify-center rounded-full border transition-colors sm:size-12 ${
                      isOpen ? "border-text-primary bg-text-primary text-background" : "border-border text-text-primary"
                    }`}
                  >
                    <Plus className="size-4" />
                  </motion.span>
                  <span className="sr-only">{isOpen ? t.work.collapse : t.work.expand}</span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`category-panel-${category.id}`}
                      role="region"
                      aria-labelledby={`category-trigger-${category.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 sm:pl-[80px]">
                        <div className="mb-7 flex flex-wrap gap-2 md:hidden">
                          {category.keywords.map((keyword) => (
                            <span key={keyword} className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary">
                              {keyword}
                            </span>
                          ))}
                        </div>
                        {projects.length > 0 ? (
                          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {projects.map((baseProject, projectIndex) => (
                              <ProjectCard
                                key={baseProject.slug}
                                project={localizeProject(baseProject, language)}
                                index={projectIndex}
                                onOpenCaseStudy={onOpenCaseStudy}
                              />
                            ))}
                          </div>
                        ) : (
                          <p className="rounded-2xl border border-dashed border-border p-8 text-text-secondary">
                            {t.work.noVerifiedProjects}
                          </p>
                        )}
                        <div className="mt-7 flex items-center gap-2 text-xs text-text-secondary">
                          <ArrowDown className="size-3.5" />
                          {verifiedCount} {verifiedCount === 1 ? t.work.projectSingular : t.work.projectPlural}
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onOpenCaseStudy,
}: {
  project: ProjectCaseStudy;
  index: number;
  onOpenCaseStudy: (project: ProjectCaseStudy, trigger?: HTMLElement) => void;
}) {
  const { t } = useLanguage();
  const cover: ProjectMediaItem | undefined = project.gallery[0];
  const video = project.gallery.find((media) => media.type === "video-link");

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface"
    >
      <button
        type="button"
        onClick={(event) => onOpenCaseStudy(project, event.currentTarget)}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-background text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        aria-label={`${t.work.openCase}: ${project.title}`}
      >
        {cover ? (
          <img
            src={cover.src}
            alt={cover.caption || project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
          />
        ) : (
          <CategoryGraphic title={project.title} />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-border bg-background/85 px-3 py-1.5 text-xs font-medium text-text-primary backdrop-blur-md">
          {video ? <Play className="size-3" /> : <ArrowUpRight className="size-3" />}
          {t.work.openCase}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-bold leading-tight tracking-[-0.03em] text-text-primary">{project.title}</h3>
          {!project.yearIsPlaceholder ? (
            <span className="shrink-0 text-xs font-medium text-text-secondary">{project.year}</span>
          ) : null}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">{project.summary}</p>
        <p className="mt-5 text-xs font-medium leading-relaxed text-text-primary">{project.role}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((technology) => (
            <span key={technology} className="rounded-full border border-border px-2.5 py-1 text-[10px] font-medium text-text-secondary">
              {technology}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-4 pt-6 text-xs font-medium">
          <Link
            to="/work/$slug"
            params={{ slug: project.slug }}
            className="text-text-primary underline decoration-border underline-offset-4 transition-colors hover:decoration-text-primary"
          >
            {t.work.fullPage}
          </Link>
          {project.externalUrl ? (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-text-secondary transition-colors hover:text-text-primary"
            >
              {video ? <Play className="size-3" /> : <ArrowUpRight className="size-3" />}
              {project.externalLabel ?? t.work.external}
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

function CategoryMark({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="hidden size-8 shrink-0 text-text-secondary/45 sm:block"
      style={{ transform: `rotate(${index * 15}deg)` }}
    >
      <circle cx="18" cy="18" r="15" stroke="currentColor" />
      <path d="M18 3V33M3 18H33M8 8L28 28" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="18" cy="18" r="3" fill="currentColor" />
    </svg>
  );
}

function CategoryGraphic({ title }: { title: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-elevated">
      <svg viewBox="0 0 300 200" className="absolute inset-0 h-full w-full text-text-secondary/30" fill="none" aria-hidden="true">
        <circle cx="150" cy="100" r="62" stroke="currentColor" />
        <circle cx="150" cy="100" r="34" stroke="currentColor" strokeDasharray="3 5" />
        <path d="M20 100H280M150 12V188" stroke="currentColor" />
      </svg>
      <span className="relative z-10 max-w-[220px] text-center text-sm font-medium text-text-secondary">{title}</span>
    </div>
  );
}
