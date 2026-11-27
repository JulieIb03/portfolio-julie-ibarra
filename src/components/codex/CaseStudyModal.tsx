import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import { localizeProject } from "@/data/project-translations";
import { localizeCategory } from "@/data/category-translations";
import { DISCIPLINE_MAP } from "@/data/disciplines";
import type { ProjectCaseStudy } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageProvider";

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { language, t } = useLanguage();
  const localizedProject = project ? localizeProject(project, language) : null;
  const category = localizedProject
    ? localizeCategory(DISCIPLINE_MAP[localizedProject.primaryDiscipline], language)
    : null;

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {localizedProject ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-background/85 p-0 backdrop-blur-md sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0, y: 40, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.99 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[94svh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-border bg-surface shadow-2xl sm:rounded-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-7">
              <span className="site-label text-text-secondary">{category?.title}</span>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.caseStudy.close}
                autoFocus
                className="flex size-10 items-center justify-center rounded-full border border-border text-text-primary transition-colors hover:bg-background"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-text-secondary">
                {!localizedProject.yearIsPlaceholder ? <span>{localizedProject.year}</span> : null}
                <span>{localizedProject.role}</span>
              </div>
              <h2 id="case-study-title" className="mt-5 max-w-3xl text-4xl font-bold leading-[1.02] tracking-[-0.05em] text-text-primary sm:text-5xl">
                {localizedProject.title}
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-secondary">{localizedProject.summary}</p>

              {localizedProject.gallery[0] ? (
                <div className="mt-8 overflow-hidden rounded-xl border border-border bg-background">
                  <img
                    src={localizedProject.gallery[0].src}
                    alt={localizedProject.gallery[0].caption || localizedProject.title}
                    className="h-auto max-h-[520px] w-full object-contain"
                  />
                </div>
              ) : (
                <div className="mt-8 rounded-xl border border-dashed border-border bg-background p-10 text-sm text-text-secondary">
                  {t.caseStudy.mediaPlaceholder}
                </div>
              )}

              <div className="mt-10 grid gap-8 md:grid-cols-2">
                <CaseBlock title={t.caseStudy.challenge} body={localizedProject.challenge} />
                <CaseBlock title={t.caseStudy.approach} body={localizedProject.approach} />
              </div>

              <div className="mt-8 border-t border-border pt-7">
                <h3 className="text-xl font-bold tracking-tight text-text-primary">{t.caseStudy.technologies}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {localizedProject.technologies.map((technology) => (
                    <span key={technology} className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-text-secondary">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <CaseBlock title={t.caseStudy.outcomes} body={localizedProject.outcomes} />
              </div>

              {localizedProject.gallery.length > 1 ? (
                <div className="mt-10 border-t border-border pt-7">
                  <h3 className="text-xl font-bold tracking-tight text-text-primary">{t.caseStudy.gallery}</h3>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {localizedProject.gallery.slice(1).map((media) => (
                      <div key={media.src} className="overflow-hidden rounded-xl border border-border bg-background">
                        {media.type === "video-link" ? (
                          <a href={media.src} target="_blank" rel="noreferrer" className="flex aspect-video items-center justify-center gap-3 text-sm font-medium text-text-primary">
                            <Play className="size-5" /> {t.caseStudy.watchVideo}
                          </a>
                        ) : (
                          <img src={media.src} alt={media.caption || localizedProject.title} loading="lazy" className="w-full object-cover" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-10 flex flex-col gap-4 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-md text-xs leading-relaxed text-text-secondary">{t.caseStudy.note}</p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/work/$slug"
                    params={{ slug: localizedProject.slug }}
                    onClick={onClose}
                    className="inline-flex items-center gap-2 rounded-full bg-text-primary px-5 py-3 text-sm font-medium text-background"
                  >
                    {t.caseStudy.fullPage}
                    <ArrowUpRight className="size-4" />
                  </Link>
                  {localizedProject.externalUrl ? (
                    <a
                      href={localizedProject.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-text-primary"
                    >
                      {localizedProject.externalLabel ?? t.caseStudy.openProject}
                      <ArrowUpRight className="size-4" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function CaseBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="border-t border-border pt-5">
      <h3 className="text-xl font-bold tracking-tight text-text-primary">{title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-text-secondary">{body}</p>
    </div>
  );
}
