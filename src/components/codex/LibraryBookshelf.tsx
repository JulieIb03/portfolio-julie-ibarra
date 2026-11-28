import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import type { PortfolioCategory, PortfolioCategoryId } from "@/data/portfolio-categories";

const MotionButton = motion.create(Button);

export interface BookshelfItem {
  category: PortfolioCategory;
  verifiedCount: number;
}

interface LibraryBookshelfProps {
  items: BookshelfItem[];
  selectedId: PortfolioCategoryId;
  isTransitioning: boolean;
  bookshelfLabel: string;
  projectSingular: string;
  projectPlural: string;
  onSelect: (id: PortfolioCategoryId) => void;
}

export function LibraryBookshelf({ items, selectedId, isTransitioning, bookshelfLabel, projectSingular, projectPlural, onSelect }: LibraryBookshelfProps) {
  const reduceMotion = useReducedMotion();
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    const selected = row?.querySelector<HTMLElement>(`[data-book-id="${selectedId}"]`);
    if (!row || !selected) return;
    const left = selected.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft;
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    if (left < row.scrollLeft || left + selected.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollTo({ left: left - (row.clientWidth - selected.offsetWidth) / 2, behavior: reduceMotion ? "instant" : "smooth" });
    }
  }, [selectedId, reduceMotion]);

  return (
    <aside aria-label={bookshelfLabel} className="library-navigation">
      <div className="library-shelf">
        <div ref={rowRef} role="tablist" aria-label={bookshelfLabel} className="library-books codex-scrollbar-hidden" onKeyDown={event => {
          const current = items.findIndex(item => item.category.id === selectedId);
          let next: number;
          if (event.key === "ArrowRight") next = (current + 1) % items.length;
          else if (event.key === "ArrowLeft") next = (current - 1 + items.length) % items.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = items.length - 1;
          else return;
          const item = items[next];
          if (!item) return;
          event.preventDefault();
          onSelect(item.category.id);
          rowRef.current?.querySelector<HTMLElement>(`[data-book-id="${item.category.id}"]`)?.focus({ preventScroll: true });
        }}>
          {[items.slice(0, 3), items.slice(3)].map((shelfItems, shelfIndex) => (
            <div className="library-shelf-row" key={shelfIndex}>
              <div className="library-shelf-volumes">
          {shelfItems.map(({ category, verifiedCount }) => {
            const isSelected = category.id === selectedId;
            return (
              <MotionButton
                key={category.id}
                variant="ghost"
                type="button"
                role="tab"
                id={`library-book-${category.id}`}
                data-book-id={category.id}
                aria-selected={isSelected}
                aria-controls="library-stage"
                tabIndex={isSelected ? 0 : -1}
                data-selected={isSelected}
                onClick={() => onSelect(category.id)}
                animate={{ y: reduceMotion ? 0 : isSelected ? (isTransitioning ? -12 : -6) : 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="library-spine group"
              >
                <span className="library-spine-band" aria-hidden="true" />
                <span className="library-spine-title">{category.title}</span>
                <span className="library-book-count" aria-label={`${verifiedCount} ${verifiedCount === 1 ? projectSingular : projectPlural}`}>{verifiedCount}</span>
                <span className="library-spine-band" aria-hidden="true" />
              </MotionButton>
            );
          })}
              </div>
              <div className="library-row-board" aria-hidden="true" />
            </div>
          ))}
        </div>
        <div className="library-shelf-board" aria-hidden="true" />
      </div>
    </aside>
  );
}
