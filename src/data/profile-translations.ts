import type { Language } from "./translations";
import { EDUCATION, EXPERIENCE, PROFESSIONAL_SKILLS } from "./profile";

const ROLE_ES: Record<string, string> = {
  "UI/UX Designer": "Diseñadora UI/UX",
  "Project Manager": "Gerente de proyectos",
  "Frontend Developer": "Desarrolladora frontend",
  "Web / Multimedia Designer": "Diseñadora web / multimedia",
  "UI/UX Designer · Unity Developer": "Diseñadora UI/UX · Desarrolladora Unity",
};

const PERIOD_ES: Record<string, string> = {
  "October 2025 — August 31, 2026": "octubre de 2025 — 31 de agosto de 2026",
  "September 2025 — Present": "septiembre de 2025 — Actualidad",
  "February 2024 — September 2025": "febrero de 2024 — septiembre de 2025",
  "March 2023 — September 2023": "marzo de 2023 — septiembre de 2023",
  "March 2023 — June 2023": "marzo de 2023 — junio de 2023",
};

const CREDENTIAL_ES: Record<string, string> = {
  "Multimedia Engineer": "Ingeniería en Multimedia",
  "Modern Web Animations": "Animaciones web modernas",
  "Figma to Lottie Course": "Curso de Figma a Lottie",
  "Video Game Training Program Certificate": "Certificado del programa de formación en videojuegos",
};

const SKILL_AREA_ES: Record<string, string> = {
  "Frontend Development": "Desarrollo frontend",
  "UX/UI Design": "Diseño UX/UI",
  "Backend Development": "Desarrollo backend",
  "Multimedia & Interactive": "Multimedia e interactividad",
  Methodologies: "Metodologías y coordinación",
  "Creative Technology & AI": "Tecnología creativa e IA",
};

const SKILL_ITEM_ES: Record<string, string> = {
  "Design Thinking": "Design Thinking",
  "Usability Testing": "Pruebas de usabilidad",
  "REST APIs": "API REST",
  "Database Integration": "Integración de bases de datos",
  "Technical Coordination": "Coordinación técnica",
  "Experience details pending": "Detalles de experiencia pendientes",
};

export function getLocalizedExperience(language: Language) {
  if (language === "en") return EXPERIENCE;
  return EXPERIENCE.map((entry) => ({
    ...entry,
    role: ROLE_ES[entry.role] ?? entry.role,
    period: PERIOD_ES[entry.period] ?? entry.period,
  }));
}

export function getLocalizedEducation(language: Language) {
  if (language === "en") return EDUCATION;
  return EDUCATION.map((entry) => ({
    ...entry,
    credential: CREDENTIAL_ES[entry.credential] ?? entry.credential,
  }));
}

export function getLocalizedSkills(language: Language) {
  if (language === "en") return PROFESSIONAL_SKILLS;
  return PROFESSIONAL_SKILLS.map((cluster) => ({
    ...cluster,
    area: SKILL_AREA_ES[cluster.area] ?? cluster.area,
    items: cluster.items.map((item) => SKILL_ITEM_ES[item] ?? item),
  }));
}
