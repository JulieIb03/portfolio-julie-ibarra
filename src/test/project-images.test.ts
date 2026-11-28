import { describe, expect, it } from "vitest";
import { PROJECT_IMAGES } from "@/data/project-images";
import { getProjectBySlug } from "@/data/projects";

const MIGRATED_PROJECT_IMAGES = {
  "acuarela-web": PROJECT_IMAGES.acuarelaWeb,
  "bcct-members-portal": PROJECT_IMAGES.curriculum,
  all4voicing: PROJECT_IMAGES.all4voicing,
  contraentrega: PROJECT_IMAGES.contraentrega,
  "havamal-2d-animation": PROJECT_IMAGES.animation2D,
  "interview-carolina-garces-bim": PROJECT_IMAGES.bimAccion,
  "bim-supervision-diploma-launch": PROJECT_IMAGES.bimInterventoria,
  "bim-infrastructure-diploma-launch": PROJECT_IMAGES.bimInfraestructura,
  "case-study-david-aguilera": PROJECT_IMAGES.casoEstudio,
} as const;

describe("project-owned image assets", () => {
  it("stores all ten uploaded images in the project's asset folder", () => {
    expect(Object.keys(PROJECT_IMAGES)).toHaveLength(10);
    for (const url of Object.values(PROJECT_IMAGES)) {
      expect(url).toMatch(/^\/__l5e\/assets-v1\/.+\.png$/);
      expect(url).not.toContain("portfolio-julie-ibarra.netlify.app");
    }
  });

  it("uses the uploaded images for both project covers and case-study galleries", () => {
    for (const [slug, imageUrl] of Object.entries(MIGRATED_PROJECT_IMAGES)) {
      const project = getProjectBySlug(slug);
      expect(project, slug).toBeDefined();
      expect(project?.coverImage, slug).toBe(imageUrl);
      expect(project?.gallery[0]?.src, slug).toBe(imageUrl);
    }
  });
});
