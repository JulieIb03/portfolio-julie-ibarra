import { describe, expect, it } from "vitest";
import { DISCIPLINES, DISCIPLINE_MAP } from "@/data/disciplines";
import { CATEGORY_TRANSLATIONS_ES } from "@/data/category-translations";
import { PROFILE } from "@/data/profile";
import { PROJECTS, getProjectsByPrimaryCategory } from "@/data/projects";
import { PROJECT_TRANSLATIONS_ES, localizeProject } from "@/data/project-translations";
import { toggleSingleOpen } from "@/lib/accordion";

const EXPECTED_CATEGORY_IDS = [
  "digital-experiences",
  "creative-development",
  "immersive-interactive",
  "motion-moving-image",
  "visual-design",
  "creative-tech-ai",
] as const;

describe("Julie Ibarra portfolio data", () => {
  it("preserves the 22 verified projects and the clearly marked future-project placeholder", () => {
    expect(PROJECTS.filter((project) => !project.isPlaceholderEntry)).toHaveLength(22);
    expect(PROJECTS.filter((project) => project.isPlaceholderEntry)).toHaveLength(1);
  });

  it("keeps exactly the six requested project categories", () => {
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
