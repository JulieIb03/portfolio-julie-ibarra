import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PORTFOLIO_CATEGORY_IDS, getPortfolioCategory, getPortfolioProjects, type PortfolioCategoryId } from "@/data/portfolio-categories";
import type { ProjectCaseStudy } from "@/data/projects";
import { localizeProject } from "@/data/project-translations";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  selectLibraryBook,
  getCatalogScrollTop,
  type LibraryState,
} from "@/lib/library-state";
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
    selectedId: "all",
    view: "catalog",
  });
  const [portalTitle, setPortalTitle] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const catalogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const shelfItems = PORTFOLIO_CATEGORY_IDS.map((id) => {
    const category = getPortfolioCategory(id, language);
    const projects = getPortfolioProjects(id);
    const verifiedCount = projects.filter((project) => !project.isPlaceholderEntry).length;
    return { category, projects, verifiedCount };
  });

  const activeCategory = getPortfolioCategory(library.selectedId, language);
  const activeProjects = getPortfolioProjects(library.selectedId).map((project) =>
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

  const handleSelectBook = (id: PortfolioCategoryId) => {
    const nextState = selectLibraryBook(library, id);
    const nextTitle = getPortfolioCategory(id, language).title;
    triggerImmersiveTransition(nextTitle, nextState);
    // Motion measures transformed elements in the next frame and restores scroll.
    // Start navigation only after that measurement has finished.
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
      const catalog = catalogRef.current;
      const shelf = catalog?.parentElement?.querySelector<HTMLElement>(".library-navigation");
      if (!catalog || !shelf) return;
      const shelfStyle = window.getComputedStyle(shelf);
      const stickyTop = Number.parseFloat(shelfStyle.top) || 0;
      const shelfSpace = window.matchMedia("(min-width: 1024px)").matches
        ? 0
        : shelf.offsetHeight + (Number.parseFloat(shelfStyle.marginBottom) || 0);
      window.scrollTo({
        top: getCatalogScrollTop(catalog.getBoundingClientRect().top, window.scrollY, stickyTop, shelfSpace),
        behavior: reduceMotion ? "instant" : "smooth",
      });
    }));
  };

  return (
    <section id="works" className="site-section scroll-mt-20 py-14 md:py-20">
      <div className="site-container site-inner">
        <SectionHeading title={t.work.eyebrow} />

        <div className="library-layout">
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
            ref={catalogRef}
            role="tabpanel"
            aria-labelledby={`library-book-${activeCategory.id}`}
            className="library-open-book"
          >
            <span
              aria-hidden="true"
              className="library-bookmark"
            />

            <AnimatePresence>
              {portalTitle ? (
                <motion.div
                  key={`portal-${portalTitle}`}
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, rotateY: -18, scale: 0.97 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-surface px-6 text-center"
                >
                  <span className="h-[2px] w-10 bg-burgundy-text" aria-hidden="true" />
                  <p className="mt-4 font-display text-2xl font-bold text-text-primary sm:text-3xl">
                    {portalTitle}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`catalog-${activeCategory.id}`}
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mb-7 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-text-primary sm:text-3xl">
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
                    <div className="library-project-pages grid grid-cols-1 gap-6 md:grid-cols-2">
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
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
