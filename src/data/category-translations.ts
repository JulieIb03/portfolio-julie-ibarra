import type { Language } from "./translations";
import type { Discipline, DisciplineId } from "./disciplines";

interface CategoryTranslation {
  title: string;
  shortTitle: string;
  summary: string;
  keywords: string[];
}

export const CATEGORY_TRANSLATIONS_ES: Record<DisciplineId, CategoryTranslation> = {
  "digital-experiences": {
    title: "Experiencias digitales",
    shortTitle: "Experiencias digitales",
    summary: "Diseño UX/UI, diseño de producto, interfaces responsivas, dashboards, aplicaciones y estrategia de producto digital.",
    keywords: ["Diseño UX/UI", "Estrategia de producto", "Sistemas de diseño", "Prototipado"],
  },
  "creative-development": {
    title: "Desarrollo creativo",
    shortTitle: "Desarrollo creativo",
    summary: "Desarrollo frontend y backend, sitios web, CMS, WordPress, Drupal, API e integraciones.",
    keywords: ["React y TypeScript", "WordPress y Drupal", "API REST", "Rendimiento y SEO"],
  },
  "immersive-interactive": {
    title: "Inmersivo e interactivo",
    shortTitle: "Inmersivo e interactivo",
    summary: "Instalaciones interactivas, desarrollo de videojuegos, narrativa interactiva, Unity, Unreal Engine y experiencias inmersivas.",
    keywords: ["Unity", "Unreal Engine", "Narrativa interactiva", "Sistemas de juego"],
  },
  "motion-moving-image": {
    title: "Animación e imagen en movimiento",
    shortTitle: "Animación y video",
    summary: "Edición de video, motion graphics, animación, producción audiovisual y narrativa visual.",
    keywords: ["Animación 2D", "Motion graphics", "After Effects", "Dirección audiovisual"],
  },
  "visual-design": {
    title: "Diseño visual y dirección de arte",
    shortTitle: "Diseño visual",
    summary: "Diseño gráfico, branding, diseño editorial, ilustración, comunicación institucional y dirección de arte.",
    keywords: ["Dirección de arte", "Sistemas editoriales", "Ilustración", "Comunicación institucional"],
  },
  "creative-tech-ai": {
    title: "Tecnología creativa e IA",
    shortTitle: "Tecnología creativa e IA",
    summary: "Inteligencia artificial, automatización, flujos con IA, chatbots, integraciones, prototipado y tecnología experimental.",
    keywords: ["Flujos con IA", "Automatización", "Chatbots", "Prototipado experimental"],
  },
};

export function localizeCategory(category: Discipline, language: Language): Discipline {
  if (language === "en") return category;
  return { ...category, ...CATEGORY_TRANSLATIONS_ES[category.id] };
}
