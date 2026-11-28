import { describe, expect, it } from "vitest";
import { PROJECT_IMAGES } from "@/data/project-images";
import { PROFILE } from "@/data/profile";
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
  "eucalyptus-fest": PROJECT_IMAGES.eucalyptus,
  "bcct-daycare-directory": PROJECT_IMAGES.directorioDaycares,
  "daycare-website-template": PROJECT_IMAGES.daycareTemplate,
  estelar: PROJECT_IMAGES.estelar,
  "kennedy-history-experience": PROJECT_IMAGES.memoriasKennedy,
  "bim-training-challenges": PROJECT_IMAGES.entrenamientoBIM,
  "bim-training-talk": PROJECT_IMAGES.gestionInfo,
  "umng-research-center-portal": PROJECT_IMAGES.portalCI,
  "member-portal-2": PROJECT_IMAGES.portalMiembros,
  "bcct-website": PROJECT_IMAGES.webBCCT,
  "custom-wp-management-naska": PROJECT_IMAGES.paginasNaska,
  "pedalea-a-la-mili-app": PROJECT_IMAGES.pedalea,
  "bim-certification-value": PROJECT_IMAGES.metodologiaBIM,
} as const;

const UPLOADED_IMAGE_KEYS = [
  "animation2D",
  "collagePortafolio",
  "eucalyptus",
  "julieIbarra",
  "acuarelaWeb",
  "all4voicing",
  "bimAccion",
  "bimInfraestructura",
  "bimInterventoria",
  "casoEstudio",
  "contraentrega",
  "curriculum",
  "daycareTemplate",
  "directorioDaycares",
  "entrenamientoBIM",
  "estelar",
  "gestionInfo",
  "mapasBogota",
  "memoriasKennedy",
  "metodologiaBIM",
  "paginasNaska",
  "pedalea",
  "portalCI",
  "portalMiembros",
  "webBCCT",
] as const;

const LOCAL_IMAGES = import.meta.glob<string>("../assets/images/*.png", {
  eager: true,
  query: "?url",
  import: "default",
});

const APP_SOURCES = import.meta.glob<string>(["../**/*.ts", "../**/*.tsx", "../**/*.css", "!../test/**"], {
  eager: true,
  query: "?raw",
  import: "default",
});

describe("project-owned image assets", () => {
  it("bundles all 26 original PNG files and resolves all 25 shared image sources locally", () => {
    expect(Object.keys(LOCAL_IMAGES)).toHaveLength(26);
    expect(Object.keys(PROJECT_IMAGES)).toHaveLength(25);
    for (const key of UPLOADED_IMAGE_KEYS) {
      expect(PROJECT_IMAGES, key).toHaveProperty(key);
    }
    for (const url of Object.values(PROJECT_IMAGES)) {
      expect(Object.values(LOCAL_IMAGES)).toContain(url);
      expect(url).toMatch(/^\/src\/assets\/images\/.+\.png$/);
    }
  });

  it("has no app image sources pointing at platform-only assets or the old image host", () => {
    for (const [path, source] of Object.entries(APP_SOURCES)) {
      expect(source, path).not.toMatch(/\/__l5e\/assets-v1\//);
      expect(source, path).not.toMatch(/portfolio-julie-ibarra\.netlify\.app\/images/);
      expect(source, path).not.toMatch(/import\s.+\.asset\.json["']/);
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

  it("serves the portrait from the project's own assets", () => {
    expect(PROFILE.portraitUrl).toBe(PROJECT_IMAGES.julieIbarra);
    expect(PROFILE.portraitUrl).toBe(LOCAL_IMAGES["../assets/images/JulieIbarra.png"]);
  });
});
