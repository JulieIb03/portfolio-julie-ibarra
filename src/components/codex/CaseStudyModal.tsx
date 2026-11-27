import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, ExternalLink, X } from "lucide-react";
import codexAiPlate from "@/assets/codex-ai-plate.png";
import { DISCIPLINE_MAP } from "@/data/disciplines";
import type { ProjectCaseStudy } from "@/data/projects";
import { FourPointStar } from "./CodexOrnaments";

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const discipline = project ? DISCIPLINE_MAP[project.primaryDiscipline] : null;
  const coverSrc = project ? (project.coverImage || codexAiPlate) : "";

  return (
    <AnimatePresence>
      {project && discipline ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs sm:p-6"
        >
          <motion.article
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border codex-hairline bg-ivory codex-shadow-plate"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b codex-hairline bg-ivory/95 px-6 py-4 backdrop-blur-xs sm:px-8">
              <div className="flex items-center gap-2.5 codex-label text-burgundy">
                <FourPointStar className="size-2.5" />
                <span>
                  {discipline.number} — {discipline.title}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  to="/work/$slug"
                  params={{ slug: project.slug }}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 border codex-hairline bg-parchment px-3 py-1.5 codex-label text-ink transition-colors hover:border-burgundy hover:text-burgundy"
                >
                  <BookOpen className="size-3.5" />
                  <span>Full Folio</span>
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="flex size-8 items-center justify-center border codex-hairline bg-parchment text-ink transition-colors hover:border-burgundy hover:text-burgundy"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 md:p-10">
              <div className="overflow-hidden border codex-hairline bg-parchment">
                <img
                  src={coverSrc}
                  alt={project.title}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
              </div>

              <div className="mt-8 flex flex-col gap-6 border-b codex-hairline pb-8 md:flex-row md:items-end md:justify-between">
                <div>
                  <h3
                    id="case-study-modal-title"
                    className="font-display text-4xl font-medium leading-tight text-ink sm:text-5xl"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
                    {project.summary}
                  </p>
                </div>
                {project.externalUrl ? (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 border border-burgundy bg-burgundy px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-burgundy-deep"
                  >
                    <span>{project.externalLabel ?? "Open Project"}</span>
                    <ExternalLink className="size-4" />
                  </a>
                ) : null}
              </div>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-b codex-hairline pb-6 sm:grid-cols-3">
                <div>
                  <dt className="codex-label text-ink-muted">Category</dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {project.disciplines.map((id) => DISCIPLINE_MAP[id].shortTitle).join(" · ")}
                  </dd>
                </div>
                <div>
                  <dt className="codex-label text-ink-muted">Year</dt>
                  <dd
                    className={`mt-1 text-sm ${project.yearIsPlaceholder ? "italic text-ink-muted" : "font-medium text-ink"}`}
                  >
                    {project.year}
                  </dd>
                </div>
                <div>
                  <dt className="codex-label text-ink-muted">My Role</dt>
                  <dd
                    className={`mt-1 text-sm ${project.roleIsPlaceholder ? "italic text-ink-muted" : "font-medium text-ink"}`}
                  >
                    {project.role}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="border codex-hairline bg-parchment/60 p-5">
                  <h4 className="codex-label text-burgundy">The Challenge</h4>
                  <p className="mt-2.5 text-sm leading-relaxed italic text-ink-muted">
                    {project.challenge}
                  </p>
                </div>
                <div className="border codex-hairline bg-parchment/60 p-5">
                  <h4 className="codex-label text-burgundy">Creative &amp; Technical Approach</h4>
                  <p className="mt-2.5 text-sm leading-relaxed italic text-ink-muted">
                    {project.approach}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h4 className="codex-label text-burgundy">Technologies &amp; Craft</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border codex-hairline bg-parchment px-3 py-1 font-mono text-xs text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="codex-label text-burgundy">Outcomes &amp; Results</h4>
                  <p className="mt-2.5 text-sm leading-relaxed italic text-ink-muted">
                    {project.outcomes}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t codex-hairline pt-6">
                <span className="font-mono text-xs text-ink-muted">
                  Editorial case study template · Verified details preserved from archive
                </span>
                <Link
                  to="/work/$slug"
                  params={{ slug: project.slug }}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-burgundy hover:underline"
                >
                  <span>Open dedicated case study page</span>
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </motion.article>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}