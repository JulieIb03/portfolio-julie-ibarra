import type { ProjectCaseStudy } from "./projects";
import type { Language } from "./translations";

interface ProjectTranslation {
  title: string;
  role: string;
  summary: string;
  externalLabel?: string;
  technologies: string[];
  galleryCaptions: string[];
}

export const PROJECT_PLACEHOLDERS_ES = {
  challenge: "[Pendiente — Añadir el reto específico del proyecto, las necesidades de usuarios o las restricciones del negocio para completar este caso de estudio.]",
  approach: "[Pendiente — Documentar la dirección creativa, la investigación, las decisiones del sistema de diseño o los detalles de implementación técnica.]",
  outcomes: "[Pendiente — Añadir resultados verificados, comentarios de usuarios o métricas cuando estén disponibles.]",
};

export const PROJECT_TRANSLATIONS_ES: Record<string, ProjectTranslation> = {
  "umng-research-center-portal": {
    title: "Portal del Centro de Investigación UMNG",
    role: "Diseñadora UI [Ampliar detalles del rol]",
    summary: "Diseño UI para el portal de revisión del Centro de Investigación de la UMNG.",
    externalLabel: "Abrir prototipo en Figma",
    technologies: ["Figma", "Prototipado interactivo", "Diseño UI"],
    galleryCaptions: ["Interfaz del portal de revisión del Centro de Investigación UMNG."],
  },
  "acuarela-web": {
    title: "Acuarela Web",
    role: "Diseñadora UI [Ampliar detalles del rol]",
    summary: "Diseño UI para Acuarela, una aplicación de gestión de guarderías.",
    externalLabel: "Ver diseño en Figma",
    technologies: ["Figma", "Diseño de interfaces web", "Sistemas de diseño"],
    galleryCaptions: ["Interfaz web de Acuarela para la gestión de guarderías."],
  },
  "eucalyptus-fest": {
    title: "Eucalyptus Fest",
    role: "Diseñadora UI [Ampliar detalles del rol]",
    summary: "Interfaz para Eucalyptus Fest 2025, un evento educativo.",
    externalLabel: "Abrir prototipo en Figma",
    technologies: ["Figma", "UI para experiencias de eventos", "Prototipo interactivo"],
    galleryCaptions: ["Interfaz del evento educativo Eucalyptus Fest 2025."],
  },
  "member-portal-2": {
    title: "Portal de Miembros 2.0",
    role: "Diseñadora UX/UI [Ampliar detalles del rol]",
    summary: "Rediseño del portal de BCCT para la gestión de microservicios.",
    externalLabel: "Ver diseño en Figma",
    technologies: ["Figma", "Arquitectura de dashboards", "Rediseño UX/UI"],
    galleryCaptions: ["Portal de miembros de BCCT rediseñado para la gestión de microservicios."],
  },
  "bcct-website": {
    title: "Sitio web de BCCT",
    role: "Desarrolladora frontend [Ampliar detalles del rol]",
    summary: "Sitio desarrollado a medida con WordPress CMS, centrado en UX y SEO.",
    externalLabel: "Visitar sitio web",
    technologies: ["WordPress CMS", "HTML5", "CSS3", "JavaScript", "SEO"],
    galleryCaptions: ["Sitio web de Bilingual Child Care Training desarrollado a medida."],
  },
  "bcct-daycare-directory": {
    title: "Directorio de guarderías BCCT",
    role: "Desarrolladora frontend [Ampliar detalles del rol]",
    summary: "Directorio con filtros, búsqueda y diseño responsivo.",
    externalLabel: "Explorar directorio",
    technologies: ["WordPress", "JavaScript", "Búsqueda y filtros", "Web responsiva"],
    galleryCaptions: ["Directorio de guarderías responsivo con búsqueda y filtros."],
  },
  "daycare-website-template": {
    title: "Plantilla web para guarderías",
    role: "Diseñadora y desarrolladora web [Ampliar detalles del rol]",
    summary: "Plantilla personalizada de WordPress para sitios de guarderías.",
    externalLabel: "Ver plantilla en línea",
    technologies: ["Tema personalizado de WordPress", "CSS3", "Diseño responsivo"],
    galleryCaptions: ["Plantilla reutilizable de WordPress creada para sitios web de guarderías."],
  },
  "bcct-members-portal": {
    title: "Portal de miembros BCCT",
    role: "Desarrolladora frontend [Ampliar detalles del rol]",
    summary: "Portal privado para la gestión de actividades de guarderías.",
    externalLabel: "Visitar portal",
    technologies: ["WordPress", "Desarrollo frontend", "Acceso privado para miembros"],
    galleryCaptions: ["Portal privado de miembros BCCT para la planeación semanal de actividades."],
  },
  "custom-wp-management-naska": {
    title: "Gestión personalizada de WordPress",
    role: "Diseñadora web / multimedia",
    summary: "Páginas personalizadas de WordPress para los programas de Naska Digital.",
    externalLabel: "Ver página del programa",
    technologies: ["WordPress", "Diseño web", "Páginas de programas"],
    galleryCaptions: ["Páginas de programas en WordPress para Naska Digital."],
  },
  "pedalea-a-la-mili-app": {
    title: "Pedalea a la Mili App",
    role: "Diseñadora UX/UI [Ampliar detalles del rol]",
    summary: "Prototipo de aplicación para ciclistas con rutas y herramientas de emergencia.",
    externalLabel: "Abrir prototipo en Figma",
    technologies: ["Figma", "UX/UI móvil", "Prototipado"],
    galleryCaptions: ["Prototipo de aplicación para ciclistas con rutas y herramientas de emergencia."],
  },
  all4voicing: {
    title: "All4Voicing",
    role: "Diseñadora UX/UI [Ampliar detalles del rol]",
    summary: "Prototipo de flujo de trabajo para servicios de accesibilidad.",
    externalLabel: "Abrir prototipo en Figma",
    technologies: ["Figma", "UX de accesibilidad", "Prototipado de flujos"],
    galleryCaptions: ["Prototipo en Figma de un flujo de trabajo para servicios de accesibilidad."],
  },
  estelar: {
    title: "Estelar",
    role: "Diseñadora UI/UX y desarrolladora Unity",
    summary: "Juego en Unity para el desarrollo sensorial en el autismo.",
    externalLabel: "Abrir prototipo de la propuesta",
    technologies: ["Unity", "Figma", "Diseño de interacción sensorial"],
    galleryCaptions: ["Juego interactivo Estelar en Unity diseñado para el desarrollo sensorial."],
  },
  contraentrega: {
    title: "Contraentrega",
    role: "Desarrolladora de videojuegos [Ampliar detalles del rol]",
    summary: "Juego arcade en Unreal: recoge cajas y supera el tiempo.",
    externalLabel: "Jugar en itch.io",
    technologies: ["Unreal Engine", "Diseño de juegos arcade", "Mecánicas interactivas"],
    galleryCaptions: ["Juego arcade contrarreloj Contraentrega, creado en Unreal Engine."],
  },
  "kennedy-history-experience": {
    title: "Experiencia histórica de Kennedy",
    role: "Creadora de experiencias interactivas [Ampliar detalles del rol]",
    summary: "Experiencia en Unity sobre la primera casa de Kennedy.",
    externalLabel: "Ver en itch.io",
    technologies: ["Unity", "Narrativa interactiva", "Reconstrucción histórica"],
    galleryCaptions: ["Experiencia histórica interactiva en Unity sobre la primera casa de Kennedy."],
  },
  "havamal-2d-animation": {
    title: "Animación 2D de Hávamál",
    role: "Animadora 2D e ilustradora [Ampliar detalles del rol]",
    summary: "Animación 2D de un fragmento de Hávamál con After Effects e Illustrator.",
    externalLabel: "Ver animación",
    technologies: ["Adobe After Effects", "Adobe Illustrator", "Animación 2D"],
    galleryCaptions: ["Adaptación animada en 2D de un fragmento de Hávamál."],
  },
  "interview-carolina-garces-bim": {
    title: "Entrevista: Carolina Garcés (BIM Manager)",
    role: "Diseñadora multimedia / Editora de video",
    summary: "Cómo la coordinación impulsa el éxito de los proyectos.",
    externalLabel: "Ver reel en Instagram",
    technologies: ["Edición de video", "Motion graphics", "Producción audiovisual"],
    galleryCaptions: ["Entrevista a Carolina Garcés, BIM Manager."],
  },
  "bim-supervision-diploma-launch": {
    title: "Lanzamiento del diplomado de supervisión BIM",
    role: "Diseñadora multimedia / Motion designer",
    summary: "Formación en control de proyectos de construcción.",
    externalLabel: "Ver pieza de lanzamiento",
    technologies: ["Motion graphics", "Edición de video", "Campaña audiovisual"],
    galleryCaptions: ["Pieza animada de lanzamiento del diplomado de supervisión BIM."],
  },
  "bim-infrastructure-diploma-launch": {
    title: "Lanzamiento del diplomado de infraestructura BIM",
    role: "Diseñadora multimedia / Motion designer",
    summary: "Formación con certificaciones tecnológicas globales.",
    externalLabel: "Ver pieza de lanzamiento",
    technologies: ["Motion graphics", "Edición de video", "Narrativa visual"],
    galleryCaptions: ["Pieza audiovisual de lanzamiento del diplomado de infraestructura BIM."],
  },
  "bim-training-challenges": {
    title: "Retos de formación BIM",
    role: "Diseñadora multimedia / Editora de video",
    summary: "Aprendizajes del equipo sobre certificación bajo ISO 19650.",
    externalLabel: "Ver video",
    technologies: ["Edición de video", "Motion graphics", "Medios institucionales"],
    galleryCaptions: ["Video sobre los aprendizajes del equipo en certificación bajo ISO 19650."],
  },
  "bim-training-talk": {
    title: "Charla de formación BIM",
    role: "Diseñadora web / multimedia",
    summary: "Expertos comparten prácticas de gestión de información basadas en BIM.",
    externalLabel: "Ver campaña visual",
    technologies: ["Diseño gráfico", "Comunicación institucional", "Diseño visual"],
    galleryCaptions: ["Campaña visual para una charla sobre gestión de información BIM."],
  },
  "bim-certification-value": {
    title: "El valor de la certificación BIM",
    role: "Diseñadora web / multimedia",
    summary: "BIM impulsa el valor en la construcción digital.",
    externalLabel: "Ver carrusel editorial",
    technologies: ["Diseño gráfico editorial", "Adobe Illustrator", "Comunicación visual"],
    galleryCaptions: ["Pieza gráfica editorial sobre el valor de la certificación BIM."],
  },
  "case-study-david-aguilera": {
    title: "Caso de estudio: David Aguilera",
    role: "Diseñadora web / multimedia",
    summary: "Beneficios de BIM en diseño y construcción, a partir de la experiencia de un egresado de Naska.",
    externalLabel: "Leer caso de estudio",
    technologies: ["Diseño editorial", "Narrativa visual", "Publicación web"],
    galleryCaptions: ["Caso de estudio editorial sobre David Aguilera, egresado de Naska Digital."],
  },
  "creative-technology-ai-placeholder": {
    title: "Tecnología creativa e IA — Proyecto futuro",
    role: "[Rol — por ejemplo, Tecnóloga creativa / Desarrolladora de flujos con IA]",
    summary: "[Pendiente — Espacio reservado para flujos con IA, prototipos de automatización, chatbots y casos de estudio de tecnología creativa experimental.]",
    technologies: ["Flujos con IA", "Automatización", "Chatbots", "Prototipado"],
    galleryCaptions: [],
  },
};

export function localizeProject(project: ProjectCaseStudy, language: Language): ProjectCaseStudy {
  if (language === "en") return project;
  const translation = PROJECT_TRANSLATIONS_ES[project.slug];
  if (!translation) return project;

  return {
    ...project,
    title: translation.title,
    role: translation.role,
    summary: translation.summary,
    externalLabel: translation.externalLabel ?? project.externalLabel ?? "",
    year: project.yearIsPlaceholder ? "[Año]" : project.year,
    challenge: project.challengeIsPlaceholder ? PROJECT_PLACEHOLDERS_ES.challenge : project.challenge,
    approach: project.approachIsPlaceholder ? PROJECT_PLACEHOLDERS_ES.approach : project.approach,
    outcomes: project.outcomesIsPlaceholder ? PROJECT_PLACEHOLDERS_ES.outcomes : project.outcomes,
    technologies: translation.technologies,
    gallery: project.gallery.map((media, index) => ({
      ...media,
      caption: translation.galleryCaptions[index] ?? media.caption,
    })),
  };
}
