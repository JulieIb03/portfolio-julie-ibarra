import type { DisciplineId } from "@/data/disciplines";

export type LibraryViewMode = "intro" | "catalog";

export interface LibraryState {
  selectedId: DisciplineId;
  view: LibraryViewMode;
}

export function selectLibraryBook(state: LibraryState, nextId: DisciplineId): LibraryState {
  if (state.selectedId === nextId && state.view === "catalog") {
    return { selectedId: nextId, view: "intro" };
  }
  return { selectedId: nextId, view: state.view };
}

export function enterLibraryCatalog(state: LibraryState): LibraryState {
  return { selectedId: state.selectedId, view: "catalog" };
}

export function returnToLibraryIntro(state: LibraryState): LibraryState {
  return { selectedId: state.selectedId, view: "intro" };
}