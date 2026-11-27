import { describe, expect, it } from "vitest";
import { DISCIPLINES } from "@/data/disciplines";
import { getProjectBySlug, getProjectsByDiscipline, PROJECTS } from "@/data/projects";
import { EDUCATION, EXPERIENCE } from "@/data/profile";

describe("Julie Ibarra Digital Codex portfolio archive", () => {
  it("organizes work into the exact six specified creative disciplines", () => {
    expect(DISCIPLINES).toHaveLength(6);
    expect(DISCIPLINES.map((d) => `${d.number} — ${d.title}`)).toEqual([
      "01 — Digital Experiences",
      "02 — Creative Development",
      "03 — Immersive & Interactive",
      "04 — Motion & Moving Image",
      "05 — Visual Design & Art Direction",
      "06 — Creative Technology & AI",
    ]);
  });

  it("preserves all 22 verified projects from the existing portfolio without dropping any", () => {
    const verifiedProjects = PROJECTS.filter((p) => !p.isPlaceholderEntry);
    expect(verifiedProjects).toHaveLength(22);
    for (const project of verifiedProjects) {
      expect(project.title.length).toBeGreaterThan(0);
      expect(project.coverImage).toMatch(/^https:\/\/portfolio-julie-ibarra\.netlify\.app\/images\//);
      expect(project.externalUrl).toMatch(/^https:\/\//);
    }
  });

  it("filters projects by discipline and resolves case studies by slug", () => {
    const immersive = getProjectsByDiscipline("immersive-interactive");
    expect(immersive.map((p) => p.slug)).toEqual([
      "estelar",
      "contraentrega",
      "kennedy-history-experience",
    ]);
    expect(getProjectBySlug("havamal-2d-animation")?.primaryDiscipline).toBe("motion-moving-image");
  });

  it("preserves verified experience and education entries", () => {
    expect(EXPERIENCE).toHaveLength(5);
    expect(EXPERIENCE[0]?.organization).toBe("Instituto Nacional de Salud");
    expect(EDUCATION).toHaveLength(4);
    expect(EDUCATION[0]?.institution).toBe("Universidad Militar Nueva Granada");
  });
});