import type { PortfolioCategoryId } from "@/data/portfolio-categories";

export type LibraryViewMode = "catalog";

export interface LibraryState {
  selectedId: PortfolioCategoryId;
  view: LibraryViewMode;
}

export function selectLibraryBook(state: LibraryState, nextId: PortfolioCategoryId): LibraryState {
  return { ...state, selectedId: nextId, view: "catalog" };
}

export function getCatalogScrollTop(catalogViewportTop: number, currentScroll: number, stickyTop: number, shelfSpace: number): number {
  return Math.max(0, currentScroll + catalogViewportTop - stickyTop - shelfSpace);
}