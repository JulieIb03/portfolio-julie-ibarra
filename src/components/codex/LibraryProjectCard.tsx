import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import type { ProjectCaseStudy, ProjectMediaItem } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageProvider";

interface LibraryProjectCardProps {
  project: ProjectCaseStudy;
  index: number;
  onOpenCaseStudy: (project: ProjectCaseStudy, trigger?: HTMLElement) => void;
}

export function LibraryProjectCard({ project, index, onOpenCaseStudy }: LibraryProjectCardProps) {
  const { t } = useLanguage();
  const cover: ProjectMediaItem | undefined = project.gallery[0];
  const video = project.gallery.find((media) => media.type === "video-link");

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay: index * 0.045, ease: [0.22, 1, 0.36, 1] }}
      className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-background transition-colors duration-200 hover:border-burgundy-border"
    >
      <button
        type="button"
        onClick={(event) => onOpenCaseStudy(project, event.currentTarget)}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-surface-elevated text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        aria-label={`${t.work.openCase}: ${project.title}`}
      >
        {cover ? (
          <img
            src={cover.src}
            alt={cover.caption || project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <CategoryPlaceholderGraphic title={project.title} />
        )}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-background/0 transition-colors duration-300 group-hover:bg-background/25"
        />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-background/90 px-2.5 py-1 font-display text-xs font-medium text-text-primary backdrop-blur-sm transition-colors group-hover:border-burgundy-border">
          {video ? <Play className="size-3" /> : null}
          <span>{t.work.openCase}</span>
          <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <button
            type="button"
            onClick={(event) => onOpenCaseStudy(project, event.currentTarget)}
            className="text-left font-display text-lg font-bold leading-snug tracking-[-0.02em] text-text-primary transition-colors hover:text-burgundy-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {project.title}
          </button>
          {!project.yearIsPlaceholder ? (
            <span className="shrink-0 font-display text-xs font-medium text-text-secondary">{project.year}</span>
          ) : null}
        </div>

        <p className="mt-2.5 font-sans text-sm leading-relaxed text-text-secondary">{project.summary}</p>

        {project.role ? (
          <p className="mt-4 font-display text-xs font-medium leading-relaxed text-text-primary">{project.role}</p>
        ) : null}

        {project.technologies.length > 0 ? (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-border bg-surface px-2 py-0.5 font-display text-[11px] font-medium text-text-secondary"
              >
                {technology}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-4 pt-5 font-display text-xs font-medium">
          <Link
            to="/work/$slug"
            params={{ slug: project.slug }}
            className="text-text-primary underline decoration-border underline-offset-4 transition-colors hover:decoration-burgundy-text"
          >
            {t.work.fullPage}
          </Link>
          {project.externalUrl ? (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-text-secondary transition-colors hover:text-text-primary"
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

function CategoryPlaceholderGraphic({ title }: { title: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-elevated">
      <svg viewBox="0 0 300 200" className="absolute inset-0 h-full w-full text-text-secondary/25" fill="none" aria-hidden="true">
        <circle cx="150" cy="100" r="56" stroke="currentColor" />
        <circle cx="150" cy="100" r="30" stroke="currentColor" strokeDasharray="3 5" />
        <path d="M24 100H276M150 18V182" stroke="currentColor" />
      </svg>
      <span className="relative z-10 max-w-[220px] text-center font-display text-sm font-medium text-text-secondary">
        {title}
      </span>
    </div>
  );
}