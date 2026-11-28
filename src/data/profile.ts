import { PROJECT_IMAGES } from "./project-images";

export interface ExperienceEntry {
  organization: string;
  role: string;
  period: string;
  resumeCopyKey: `resume.experience.job${0 | 1 | 2 | 3 | 4}`;
  isCurrent?: boolean;
}

export interface EducationEntry {
  institution: string;
  credential: string;
  period: string;
}

export interface SkillCluster {
  area: string;
  items: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  focus: string;
  description: string;
}

export const PROFILE = {
  name: "Julie Ibarra",
  roleLine: "Multimedia Engineer · Creative Technologist",
  tagline: "Beyond the boundaries of a single medium.",
  heroLead:
    "I design, develop and create digital experiences where technology meets visual storytelling.",
  portraitUrl: PROJECT_IMAGES.julieIbarra,
  email: "julie162002@gmail.com",
  aboutHeading: "Where engineering rigor meets human sciences and visual narrative",
  aboutParagraphs: [
    "I explore the intersection of technology and human sciences to create thoughtful digital experiences. Working across product design, UX/UI, frontend and backend development, interactive experiences, audiovisual production, visual design and creative technology, I move comfortably from early conceptualization to technical execution.",
    "My background as a Multimedia Engineer — paired with my involvement in medieval history reconstruction — brings a distinctive editorial lens to my work: attention to craft, structure, historical research and narrative coherence across every medium.",
  ],
  transversalCapability: {
    label: "Transversal Practice",
    title: "Project Management & Technical Coordination",
    description:
      "Rather than living as an isolated discipline, technical coordination and project management run across every chapter of my work — aligning design teams, developers, content producers and stakeholders through Agile and Scrum workflows.",
  },
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/julieib/" },
    { label: "GitHub", href: "https://github.com/JulieIb03" },
    { label: "Behance", href: "https://www.behance.net/julieaibarra" },
  ],
} as const;

export const EXPERIENCE: ExperienceEntry[] = [
  {
    organization: "Oblicua S.A.S",
    role: "Project Manager",
    period: "September 2025 — Present",
    resumeCopyKey: "resume.experience.job3",
    isCurrent: true,
  },
  {
    organization: "Instituto Nacional de Salud",
    role: "UI/UX Designer",
    period: "October 2025 — August 31, 2026",
    resumeCopyKey: "resume.experience.job4",
    isCurrent: false,
  },
  {
    organization: "Bilingual Child Care Training",
    role: "Frontend Developer",
    period: "February 2024 — September 2025",
    resumeCopyKey: "resume.experience.job2",
  },
  {
    organization: "Naska Digital",
    role: "Web / Multimedia Designer",
    period: "March 2023 — September 2023",
    resumeCopyKey: "resume.experience.job1",
  },
  {
    organization: "Fundación Surcos",
    role: "UI/UX Designer · Unity Developer",
    period: "March 2023 — June 2023",
    resumeCopyKey: "resume.experience.job0",
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    institution: "Universidad Militar Nueva Granada",
    credential: "Multimedia Engineer",
    period: "2019 — 2024",
  },
  {
    institution: "Udemy",
    credential: "Modern Web Animations",
    period: "2025",
  },
  {
    institution: "Lottie Files",
    credential: "Figma to Lottie Course",
    period: "2024",
  },
  {
    institution: "Naska Digital & Cámara de Comercio de Bogotá",
    credential: "Video Game Training Program Certificate",
    period: "2023",
  },
];

export const PROFESSIONAL_SKILLS: SkillCluster[] = [
  {
    area: "Frontend Development",
    items: ["HTML5", "CSS3", "JavaScript", "React.js", "WordPress"],
  },
  {
    area: "UX/UI Design",
    items: ["Figma", "Design Thinking", "Usability Testing"],
  },
  {
    area: "Backend Development",
    items: ["PHP", "Node.js", "REST APIs", "Database Integration"],
  },
  {
    area: "Multimedia & Interactive",
    items: ["After Effects", "Adobe Illustrator", "Photoshop", "Unity", "Unreal Engine"],
  },
  {
    area: "Methodologies",
    items: ["Agile", "Scrum", "Technical Coordination"],
  },
  {
    area: "Creative Technology & AI",
    items: ["Experience details pending"],
  },
];

export const PERSONAL_SKILLS: string[] = [
  "Research",
  "Communication",
  "Creativity",
  "Teamwork",
  "Adaptability",
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "I",
    title: "Research & Conceptualization",
    focus: "Discovery · User Inquiry · Framing",
    description:
      "Every work begins by understanding the human context, institutional goals and narrative thread before choosing a medium or stack.",
  },
  {
    number: "II",
    title: "Architecture & Interface Design",
    focus: "Information Architecture · UX/UI · Systems",
    description:
      "Translating findings into clear flows, Figma prototypes and visual systems that balance usability with art-directed personality.",
  },
  {
    number: "III",
    title: "Creative Engineering & Media Craft",
    focus: "Frontend · Backend · Interactive · Motion",
    description:
      "Building across web technologies, real-time engines, motion graphics and emerging AI workflows without losing fidelity to the original vision.",
  },
  {
    number: "IV",
    title: "Coordination & Iterative Delivery",
    focus: "Agile · Usability Testing · QA",
    description:
      "Guiding multidisciplinary collaboration, validating with real users and delivering resilient, maintainable experiences.",
  },
];