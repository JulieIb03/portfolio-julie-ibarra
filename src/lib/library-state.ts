import type { DisciplineId } from "@/data/disciplines";

export type LibraryViewMode = "catalog";

export interface LibraryState {
  selectedId: DisciplineId;
  view: LibraryViewMode;
}

export function selectLibraryBook(state: LibraryState, nextId: DisciplineId): LibraryState {
  return { ...state, selectedId: nextId, view: "catalog" };
}