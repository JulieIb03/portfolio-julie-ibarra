import { describe, expect, it } from "vitest";
import { getPortfolioProjects, PORTFOLIO_CATEGORY_IDS } from "@/data/portfolio-categories";
import { PROJECTS } from "@/data/projects";

const slugs = (id: Parameters<typeof getPortfolioProjects>[0]) => getPortfolioProjects(id).map(project => project.slug);

describe("public portfolio filters", () => {
  it("offers exactly six filters including See All", () => {
    expect(PORTFOLIO_CATEGORY_IDS).toEqual(["all", "ux-ui-web", "web-development", "games-interactive", "multimedia-graphic", "video-motion"]);
  });
  it("See All preserves every portfolio entry with no duplicates", () => {
    expect(getPortfolioProjects("all")).toEqual(PROJECTS);
    expect(new Set(slugs("all")).size).toBe(22);
  });
  it("UX/UI includes documented interface and website design but not video-only work", () => {
    expect(slugs("ux-ui-web")).toEqual(["umng-research-center-portal", "acuarela-web", "eucalyptus-fest", "member-portal-2", "bcct-website", "bcct-daycare-directory", "daycare-website-template", "custom-wp-management-naska", "pedalea-a-la-mili-app", "all4voicing", "estelar"]);
  });
  it("Web Development includes implemented sites and portals, not Figma-only prototypes", () => {
    expect(slugs("web-development")).toEqual(["bcct-website", "bcct-daycare-directory", "daycare-website-template", "bcct-members-portal", "custom-wp-management-naska"]);
  });
  it("Games and Interactive Projects contains the three verified engine projects", () => {
    expect(slugs("games-interactive")).toEqual(["estelar", "contraentrega", "kennedy-history-experience"]);
  });
  it("Multimedia and Graphic Design includes visual communication and audiovisual work", () => {
    expect(slugs("multimedia-graphic")).toEqual(["havamal-2d-animation", "interview-carolina-garces-bim", "bim-supervision-diploma-launch", "bim-infrastructure-diploma-launch", "bim-training-challenges", "bim-training-talk", "bim-certification-value", "case-study-david-aguilera"]);
  });
  it("Video and Motion contains the five verified audiovisual projects", () => {
    expect(slugs("video-motion")).toEqual(["havamal-2d-animation", "interview-carolina-garces-bim", "bim-supervision-diploma-launch", "bim-infrastructure-diploma-launch", "bim-training-challenges"]);
  });
  it("allows a relevant project in more than one category without inventing placeholder memberships", () => {
    expect(slugs("ux-ui-web")).toContain("estelar");
    expect(slugs("games-interactive")).toContain("estelar");
    for (const id of PORTFOLIO_CATEGORY_IDS.filter(id => id !== "all")) {
      expect(slugs(id)).not.toContain("creative-technology-ai-placeholder");
    }
  });
});