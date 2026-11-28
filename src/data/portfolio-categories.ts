import { PROJECTS } from "./projects";
import type { Language } from "./translations";

export type PortfolioCategoryId = "all" | "ux-ui-web" | "web-development" | "games-interactive" | "multimedia-graphic" | "video-motion";

export interface PortfolioCategory {
  id: PortfolioCategoryId;
  title: string;
  summary: string;
}

export const PORTFOLIO_CATEGORY_IDS: PortfolioCategoryId[] = ["all", "ux-ui-web", "web-development", "games-interactive", "multimedia-graphic", "video-motion"];

const COPY: Record<Language, Record<PortfolioCategoryId, { title: string; summary: string }>> = {
  en: {
    all: { title: "See All", summary: "All portfolio projects across design, development, interactive experiences and multimedia." },
    "ux-ui-web": { title: "UX/UI & Web Design", summary: "Interface and experience design for websites, applications and interactive projects." },
    "web-development": { title: "Web Development", summary: "Websites, web applications, custom WordPress pages and portals." },
    "games-interactive": { title: "Games & Interactive Projects", summary: "Games and interactive experiences built with Unity and Unreal Engine." },
    "multimedia-graphic": { title: "Multimedia & Graphic Design", summary: "Illustration, editorial design and visual communication across multimedia." },
    "video-motion": { title: "Video Editing & Motion Graphics", summary: "Audiovisual editing, animation and motion graphics." },
  },
  es: {
    all: { title: "Ver todos", summary: "Todos los proyectos de diseño, desarrollo, experiencias interactivas y multimedia." },
    "ux-ui-web": { title: "Diseño UX/UI y Web", summary: "Diseño de interfaces y experiencias para sitios web, aplicaciones y proyectos interactivos." },
    "web-development": { title: "Desarrollo Web", summary: "Sitios web, aplicaciones web, páginas personalizadas de WordPress y portales." },
    "games-interactive": { title: "Videojuegos y Proyectos Interactivos", summary: "Videojuegos y experiencias interactivas creados con Unity y Unreal Engine." },
    "multimedia-graphic": { title: "Diseño Multimedia y Gráfico", summary: "Ilustración, diseño editorial y comunicación visual en distintos medios." },
    "video-motion": { title: "Edición de Video y Motion Graphics", summary: "Edición audiovisual, animación y motion graphics." },
  },
};

// Archive discipline memberships describe verified work; filters may overlap.
// BCCT's site and directory additionally document UX and responsive web design.
export function getPortfolioProjects(id: PortfolioCategoryId) {
  if (id === "all") return PROJECTS;
  return PROJECTS.filter(project => {
    if (project.isPlaceholderEntry) return false;
    switch (id) {
      case "ux-ui-web":
        return project.disciplines.includes("digital-experiences") || ["bcct-website", "bcct-daycare-directory"].includes(project.slug);
      case "web-development":
        return project.primaryDiscipline === "creative-development";
      case "games-interactive":
        return project.disciplines.includes("immersive-interactive");
      case "multimedia-graphic":
        return project.disciplines.includes("visual-design") || project.disciplines.includes("motion-moving-image");
      case "video-motion":
        return project.disciplines.includes("motion-moving-image");
    }
  });
}

export function getPortfolioCategory(id: PortfolioCategoryId, language: Language): PortfolioCategory {
  return { id, ...COPY[language][id] };
}