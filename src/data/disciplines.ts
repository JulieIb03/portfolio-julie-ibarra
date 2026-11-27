export type DisciplineId =
  | "digital-experiences"
  | "creative-development"
  | "immersive-interactive"
  | "motion-moving-image"
  | "visual-design"
  | "creative-tech-ai";

export interface Discipline {
  id: DisciplineId;
  number: string;
  roman: string;
  title: string;
  shortTitle: string;
  summary: string;
  keywords: string[];
  folioNote: string;
}

export const DISCIPLINES: Discipline[] = [
  {
    id: "digital-experiences",
    number: "01",
    roman: "I",
    title: "Digital Experiences",
    shortTitle: "Digital Experiences",
    summary:
      "UX/UI design, product design, responsive interfaces, dashboards, applications and digital product strategy.",
    keywords: ["UX/UI Design", "Product Strategy", "Design Systems", "Prototyping"],
    folioNote: "Human-centered interfaces shaped with editorial clarity and usability.",
  },
  {
    id: "creative-development",
    number: "02",
    roman: "II",
    title: "Creative Development",
    shortTitle: "Creative Development",
    summary:
      "Frontend development, backend development, websites, CMS, WordPress, Drupal, APIs and integrations.",
    keywords: ["React & TypeScript", "WordPress & Drupal", "REST APIs", "Performance & SEO"],
    folioNote: "Crafted code translating design intent into resilient digital architecture.",
  },
  {
    id: "immersive-interactive",
    number: "03",
    roman: "III",
    title: "Immersive & Interactive",
    shortTitle: "Immersive & Interactive",
    summary:
      "Interactive installations, game development, interactive storytelling, Unity, Unreal Engine and immersive experiences.",
    keywords: ["Unity", "Unreal Engine", "Interactive Storytelling", "Playful Systems"],
    folioNote: "Spatial worlds and interactive narratives built for curiosity and play.",
  },
  {
    id: "motion-moving-image",
    number: "04",
    roman: "IV",
    title: "Motion & Moving Image",
    shortTitle: "Motion & Moving Image",
    summary:
      "Video editing, motion graphics, animation, audiovisual production and visual storytelling.",
    keywords: ["2D Animation", "Motion Graphics", "After Effects", "Audiovisual Direction"],
    folioNote: "Rhythm, kinetic storytelling and frame-by-frame editorial direction.",
  },
  {
    id: "visual-design",
    number: "05",
    roman: "V",
    title: "Visual Design & Art Direction",
    shortTitle: "Visual Design",
    summary:
      "Graphic design, branding, editorial design, illustration, institutional communication and art direction.",
    keywords: ["Art Direction", "Editorial Systems", "Illustration", "Institutional Comms"],
    folioNote: "Cohesive visual languages anchored in typography, proportion and craft.",
  },
  {
    id: "creative-tech-ai",
    number: "06",
    roman: "VI",
    title: "Creative Technology & AI",
    shortTitle: "Creative Tech & AI",
    summary:
      "Artificial intelligence, automation, AI-powered workflows, chatbots, integrations, prototyping and experimental technology.",
    keywords: ["AI Workflows", "Automation", "Chatbots", "Experimental Prototyping"],
    folioNote: "Applied intelligence and experimental prototypes bridging craft and automation.",
  },
];

export const DISCIPLINE_MAP: Record<DisciplineId, Discipline> = Object.fromEntries(
  DISCIPLINES.map((d) => [d.id, d]),
) as Record<DisciplineId, Discipline>;