import { describe, expect, it } from "vitest";
import { DISCIPLINES, DISCIPLINE_MAP } from "@/data/disciplines";
import { CATEGORY_TRANSLATIONS_ES } from "@/data/category-translations";
import { PROFILE } from "@/data/profile";
import { PROJECTS, getProjectsByPrimaryCategory } from "@/data/projects";
import { PROJECT_TRANSLATIONS_ES, localizeProject } from "@/data/project-translations";
import { PORTFOLIO_CATEGORY_IDS } from "@/data/portfolio-categories";
import { toggleSingleOpen } from "@/lib/accordion";
import {
  selectLibraryBook,
  getCatalogScrollTop,
} from "@/lib/library-state";

const EXPECTED_CATEGORY_IDS = [
  "digital-experiences",
  "creative-development",
  "immersive-interactive",
  "motion-moving-image",
  "visual-design",
  "creative-tech-ai",
] as const;

describe("Julie Ibarra portfolio data", () => {
  it("preserves exactly 22 verified projects and removes the future-project entry", () => {
    expect(PROJECTS.filter((project) => !project.isPlaceholderEntry)).toHaveLength(22);
    expect(PROJECTS.filter((project) => project.isPlaceholderEntry)).toHaveLength(0);
    expect(PROJECTS.some(project => project.slug === "creative-technology-ai-placeholder")).toBe(false);
  });

  it("preserves archive discipline metadata", () => {
    expect(DISCIPLINES.map((category) => category.id)).toEqual(EXPECTED_CATEGORY_IDS);
    for (const category of DISCIPLINES) {
      expect(DISCIPLINE_MAP[category.id]).toBe(category);
      expect(CATEGORY_TRANSLATIONS_ES[category.id].title.length).toBeGreaterThan(0);
    }
  });

  it("places each project in one primary category without duplicates", () => {
    const groupedProjects = DISCIPLINES.flatMap((category) =>
      getProjectsByPrimaryCategory(category.id).map((project) => project.slug),
    );
    expect(groupedProjects).toHaveLength(PROJECTS.length);
    expect(new Set(groupedProjects).size).toBe(PROJECTS.length);
    expect(
      getProjectsByPrimaryCategory("creative-tech-ai").filter((project) => !project.isPlaceholderEntry),
    ).toHaveLength(0);
  });

  it("provides Spanish content for every project without changing its route slug", () => {
    for (const project of PROJECTS) {
      const translation = PROJECT_TRANSLATIONS_ES[project.slug];
      expect(translation, project.slug).toBeDefined();
      if (!translation) throw new Error(`Missing Spanish translation for ${project.slug}`);
      const localized = localizeProject(project, "es");
      expect(localized.slug).toBe(project.slug);
      expect(localized.title).toBe(translation.title);
      expect(localized.summary).toBe(translation.summary);
      expect(localized.role).toBe(translation.role);
      expect(localized.technologies).toEqual(translation.technologies);
      expect(localized.gallery.map((media) => media.caption)).toEqual(translation.galleryCaptions);
    }
  });

  it("uses the confirmed public contact email", () => {
    expect(PROFILE.email).toBe("julie162002@gmail.com");
  });
});

describe("single-open project categories", () => {
  it("opens the selected category and closes the previous one", () => {
    expect(toggleSingleOpen(null, "digital-experiences")).toBe("digital-experiences");
    expect(toggleSingleOpen("digital-experiences", "creative-development")).toBe("creative-development");
  });

  it("collapses an already open category when selected again", () => {
    expect(toggleSingleOpen("digital-experiences", "digital-experiences")).toBeNull();
  });
});

describe("interactive library bookshelf navigation", () => {
  it("scrolls the catalog to the top while leaving room for desktop navigation", () => {
    expect(getCatalogScrollTop(-400, 1800, 100, 0)).toBe(1300);
  });

  it("leaves the mobile shelf visible above the catalog without a negative scroll target", () => {
    expect(getCatalogScrollTop(-400, 1800, 76, 180)).toBe(1144);
    expect(getCatalogScrollTop(20, 0, 76, 180)).toBe(0);
  });
  it("opens each of the six catalogs directly with a single selection", () => {
    const initial = { selectedId: "all" as const, view: "catalog" as const };
    for (const categoryId of PORTFOLIO_CATEGORY_IDS) {
      expect(selectLibraryBook(initial, categoryId)).toEqual({ selectedId: categoryId, view: "catalog" });
    }
  });

  it("keeps the catalog open when reselecting its highlighted book", () => {
    const catalog = { selectedId: "web-development" as const, view: "catalog" as const };
    expect(selectLibraryBook(catalog, "web-development")).toEqual(catalog);
  });
});
