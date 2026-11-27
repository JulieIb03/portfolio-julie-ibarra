import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DISCIPLINES, DISCIPLINE_MAP, type DisciplineId } from "@/data/disciplines";
import { localizeCategory } from "@/data/category-translations";
import { getProjectsByPrimaryCategory, type ProjectCaseStudy } from "@/data/projects";
import { localizeProject } from "@/data/project-translations";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  enterLibraryCatalog,
  returnToLibraryIntro,
  selectLibraryBook,
  type LibraryState,
} from "@/lib/library-state";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./CodexOrnaments";
import { LibraryBookshelf } from "./LibraryBookshelf";
import { LibraryProjectCard } from "./LibraryProjectCard";

interface SelectedWorksSectionProps {
  onOpenCaseStudy: (project: ProjectCaseStudy, trigger?: HTMLElement) => void;
}

const PORTAL_DURATION_MS = 320;

export function SelectedWorksSection({ onOpenCaseStudy }: SelectedWorksSectionProps) {
  const { language, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [library, setLibrary] = useState<LibraryState>({
    selectedId: "digital-experiences",
    view: "intro",
  });
  const [portalTitle, setPortalTitle] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const shelfItems = DISCIPLINES.map((baseCategory) => {
    const category = localizeCategory(baseCategory, language);
    const projects = getProjectsByPrimaryCategory(baseCategory.id);
    const verifiedCount = projects.filter((project) => !project.isPlaceholderEntry).length;
    return { category, projects, verifiedCount };
  });

  const activeBase = DISCIPLINE_MAP[library.selectedId];
  const activeCategory = localizeCategory(activeBase, language);
  const activeProjects = getProjectsByPrimaryCategory(library.selectedId).map((project) =>
    localizeProject(project, language),
  );
  const activeVerifiedCount = activeProjects.filter((project) => !project.isPlaceholderEntry).length;

  const triggerImmersiveTransition = (title: string, nextState: LibraryState) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (reduceMotion) {
      setPortalTitle(null);
      setLibrary(nextState);
      return;
    }
    setPortalTitle(title);
    setLibrary(nextState);
    timerRef.current = window.setTimeout(() => {
      setPortalTitle(null);
      timerRef.current = null;
    }, PORTAL_DURATION_MS);
  };

  const handleSelectBook = (id: DisciplineId) => {
    const nextState = selectLibraryBook(library, id);
    if (library.view === "catalog" && nextState.view === "catalog" && id !== library.selectedId) {
      const nextTitle = localizeCategory(DISCIPLINE_MAP[id], language).title;
      triggerImmersiveTransition(nextTitle, nextState);
      return;
    }
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setPortalTitle(null);
    setLibrary(nextState);
  };

  const handleExploreProjects = () => {
    triggerImmersiveTransition(activeCategory.title, enterLibraryCatalog(library));
  };

  const handleReturnToIntro = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setPortalTitle(null);
    setLibrary((current) => returnToLibraryIntro(current));
  };

  return (
    <section id="works" className="site-section scroll-mt-20 py-14 md:py-20">
      <div className="site-container site-inner">
        <SectionHeading title={t.work.eyebrow} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[276px_minmax(0,1fr)] lg:items-start lg:gap-8">
          <LibraryBookshelf
            items={shelfItems.map(({ category, verifiedCount }) => ({ category, verifiedCount }))}
            selectedId={library.selectedId}
            isTransitioning={portalTitle !== null}
            bookshelfLabel={t.work.bookshelfLabel}
            projectSingular={t.work.projectSingular}
            projectPlural={t.work.projectPlural}
            onSelect={handleSelectBook}
          />

          <div
            id="library-stage"
            role="tabpanel"
            aria-labelledby={`library-book-${activeCategory.id}`}
            className="relative min-h-[460px] min-w-0 overflow-hidden rounded-xl border border-border bg-surface p-6 sm:p-8 lg:p-10"
          >
            <span
              aria-hidden="true"
              className="absolute right-8 top-0 h-3 w-8 rounded-b-sm bg-burgundy"
            />

            <AnimatePresence>
              {portalTitle ? (
                <motion.div
                  key={`portal-${portalTitle}`}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-surface/95 px-6 text-center backdrop-blur-sm"
                >
                  <span className="h-[2px] w-10 bg-burgundy-text" aria-hidden="true" />
                  <p className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-text-primary sm:text-3xl">
                    {portalTitle}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <AnimatePresence mode="wait" initial={false}>
              {library.view === "intro" ? (
                <motion.div
                  key={`intro-${activeCategory.id}`}
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: 14, scale: 0.985 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, filter: "blur(4px)" }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-h-[380px] flex-col justify-between"
                >
                  <div>
                    <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-burgundy-text">
                      {activeVerifiedCount > 0
                        ? `${activeVerifiedCount} ${activeVerifiedCount === 1 ? t.work.projectSingular : t.work.projectPlural}`
                        : t.work.noVerifiedProjects}
                    </p>

                    <h3 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-text-primary sm:text-4xl">
                      {activeCategory.title}
                    </h3>

                    <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-text-secondary sm:text-lg">
                      {activeCategory.summary}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {activeCategory.keywords.map((keyword) => (
                        <span
                          key={keyword}
                          className="rounded-md border border-border bg-background px-3 py-1 font-display text-xs font-medium text-text-secondary"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-10 border-t border-border pt-7">
                    <Button
                      variant="ghost"
                      type="button"
                      onClick={handleExploreProjects}
                      className="group inline-flex h-auto items-center gap-3 rounded-md border border-burgundy-text bg-burgundy px-6 py-3.5 font-display text-sm font-semibold text-text-primary transition-colors hover:bg-burgundy-deep hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>{t.work.exploreProjects}</span>
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={`catalog-${activeCategory.id}`}
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mb-7 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={handleReturnToIntro}
                        className="inline-flex items-center gap-2 font-display text-xs font-medium text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <ArrowLeft className="size-3.5" />
                        <span>{t.work.backToOverview}</span>
                      </button>
                      <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-text-primary sm:text-3xl">
                        {activeCategory.title}
                      </h3>
                      <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed text-text-secondary">
                        {activeCategory.summary}
                      </p>
                    </div>
                    <span className="shrink-0 font-display text-xs font-semibold text-burgundy-text">
                      {activeVerifiedCount} {activeVerifiedCount === 1 ? t.work.projectSingular : t.work.projectPlural}
                    </span>
                  </div>

                  {activeProjects.length > 0 ? (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      {activeProjects.map((project, projectIndex) => (
                        <LibraryProjectCard
                          key={project.slug}
                          project={project}
                          index={projectIndex}
                          onOpenCaseStudy={onOpenCaseStudy}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-xl border border-dashed border-border p-8 font-sans text-sm text-text-secondary">
                      {t.work.noVerifiedProjects}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
