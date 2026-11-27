import { motion, useReducedMotion } from "framer-motion";
import type { Discipline, DisciplineId } from "@/data/disciplines";

const SPINE_HEIGHTS = [
  "min-h-[68px]",
  "min-h-[62px]",
  "min-h-[70px]",
  "min-h-[64px]",
  "min-h-[72px]",
  "min-h-[64px]",
] as const;

const SPINE_INSETS = ["mr-0", "mr-2", "mr-1", "mr-2.5", "mr-0.5", "mr-1.5"] as const;

export interface BookshelfItem {
  category: Discipline;
  verifiedCount: number;
}

interface LibraryBookshelfProps {
  items: BookshelfItem[];
  selectedId: DisciplineId;
  isTransitioning: boolean;
  bookshelfLabel: string;
  projectSingular: string;
  projectPlural: string;
  onSelect: (id: DisciplineId) => void;
}

export function LibraryBookshelf({
  items,
  selectedId,
  isTransitioning,
  bookshelfLabel,
  projectSingular,
  projectPlural,
  onSelect,
}: LibraryBookshelfProps) {
  const reduceMotion = useReducedMotion();

  return (
    <>
      {/* Mobile compact sticky horizontal book selector */}
      <div
        role="tablist"
        aria-label={bookshelfLabel}
        className="sticky top-[76px] z-20 -mx-6 mb-4 border-y border-border bg-background/95 px-6 py-3 backdrop-blur-md lg:hidden"
      >
        <div className="codex-scrollbar-hidden flex snap-x gap-2 overflow-x-auto pb-0.5">
          {items.map(({ category }) => {
            const isSelected = category.id === selectedId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-selected={isSelected}
                onClick={() => onSelect(category.id)}
                className="library-spine flex shrink-0 snap-start items-center gap-2 rounded-md px-3.5 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  aria-hidden="true"
                  className={`h-4 w-[3px] rounded-full ${isSelected ? "bg-text-primary" : "bg-burgundy-border"}`}
                />
                <span className="whitespace-nowrap font-display text-xs font-semibold text-text-primary">
                  {category.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop persistent vertical bookshelf */}
      <aside aria-label={bookshelfLabel} className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
        <div className="library-shelf rounded-xl p-3">
          <div className="mb-2 h-1.5 rounded-sm bg-surface-elevated/60" aria-hidden="true" />
          <div role="tablist" aria-orientation="vertical" aria-label={bookshelfLabel} className="flex flex-col gap-2">
            {items.map(({ category, verifiedCount }, index) => {
              const isSelected = category.id === selectedId;
              const heightClass = SPINE_HEIGHTS[index] ?? "min-h-[64px]";
              const insetClass = isSelected ? "mr-0" : (SPINE_INSETS[index] ?? "mr-0");
              const pullX = reduceMotion ? 0 : isSelected ? (isTransitioning ? 12 : 7) : 0;

              return (
                <motion.button
                  key={category.id}
                  type="button"
                  role="tab"
                  id={`library-book-${category.id}`}
                  aria-selected={isSelected}
                  aria-controls="library-stage"
                  data-selected={isSelected}
                  onClick={() => onSelect(category.id)}
                  animate={{ x: pullX }}
                  {...(!reduceMotion && !isSelected ? { whileHover: { x: 4 } } : {})}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className={`library-spine group flex items-center justify-between gap-3 rounded-md px-3.5 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${heightClass} ${insetClass}`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex shrink-0 flex-col items-center gap-1" aria-hidden="true">
                      <span className="library-spine-ridge h-3 w-[2px] rounded-full" />
                      <span
                        className={`size-1.5 rounded-full transition-colors ${
                          isSelected ? "bg-text-primary" : "bg-burgundy-text/80 group-hover:bg-burgundy-text"
                        }`}
                      />
                      <span className="library-spine-ridge h-3 w-[2px] rounded-full" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-[13px] font-semibold leading-snug text-text-primary">
                        {category.title}
                      </span>
                      <span
                        className={`mt-0.5 block font-sans text-[11px] ${
                          isSelected ? "text-text-primary/80" : "text-text-secondary"
                        }`}
                      >
                        {verifiedCount} {verifiedCount === 1 ? projectSingular : projectPlural}
                      </span>
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="library-spine-ridge h-7 w-[2px] shrink-0 rounded-full"
                  />
                </motion.button>
              );
            })}
          </div>
          <div className="mt-2 h-2 rounded-sm bg-surface-elevated/70" aria-hidden="true" />
        </div>
      </aside>
    </>
  );
}