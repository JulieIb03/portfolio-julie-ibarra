import type { Language } from "./translations";

interface ProjectDetails {
  challenge: string;
  approach: string;
  outcomes: string;
}

function details(en: [string, string, string], es: [string, string, string]): Record<Language, ProjectDetails> {
  const unpack = ([challenge, approach, outcomes]: [string, string, string]) => ({ challenge, approach, outcomes });
  return { en: unpack(en), es: unpack(es) };
}

// Editorial copy grounded in the archived summaries, tools, screenshots and deliverable links.
// Describe the work produced, not unverified performance gains, research or business impact.
export const PROJECT_DETAILS: Record<string, Record<Language, ProjectDetails>> = {
  "umng-research-center-portal": details([
    "Design an interface for the UMNG Research Center's application review process.",
    "UI design and interactive prototyping in Figma, with application records and review statuses presented in the portal interface.",
    "A Figma portal prototype showing application records, review statuses and the research center's review interface."
  ], [
    "Diseñar una interfaz para el proceso de revisión de postulaciones del Centro de Investigación de la UMNG.",
    "Diseño UI y prototipado interactivo en Figma, con registros de postulaciones y estados de revisión en la interfaz del portal.",
    "Un prototipo de portal en Figma que presenta registros de postulaciones, estados de revisión y la interfaz del centro de investigación."
  ]),
  "acuarela-web": details([
    "Present Acuarela's daycare management product through a dedicated web interface.",
    "Web UI design in Figma, combining product presentation, a central demonstration area and a consistent interface system.",
    "A web design for Acuarela that brings its daycare management product, demonstration and client references into one visual presentation."
  ], [
    "Presentar el producto de gestión de guarderías de Acuarela mediante una interfaz web dedicada.",
    "Diseño de interfaz web en Figma, con presentación del producto, un área central de demostración y un sistema visual consistente.",
    "Un diseño web para Acuarela que reúne su producto de gestión de guarderías, la demostración y las referencias de clientes en una misma presentación visual."
  ]),
  "eucalyptus-fest": details([
    "Create a digital interface for the Eucalyptus Fest 2025 educational event.",
    "Event UI design and interactive prototyping in Figma, presenting the destination, event dates and registration actions.",
    "An interactive Figma prototype for Eucalyptus Fest 2025, with event information and registration entry points."
  ], [
    "Crear una interfaz digital para el evento educativo Eucalyptus Fest 2025.",
    "Diseño UI para eventos y prototipado interactivo en Figma, con el destino, las fechas y las acciones de inscripción.",
    "Un prototipo interactivo en Figma para Eucalyptus Fest 2025, con información del evento y accesos a la inscripción."
  ]),
  "member-portal-2": details([
    "Redesign the BCCT member portal for microservices management.",
    "UX/UI redesign in Figma, using a dashboard structure to present daycare information and access to the member service ecosystem.",
    "A redesigned member portal interface that groups daycare information and microservice access within a dashboard."
  ], [
    "Rediseñar el portal de miembros de BCCT para la gestión de microservicios.",
    "Rediseño UX/UI en Figma, con una estructura de dashboard para presentar la información de las guarderías y el acceso a los servicios de miembros.",
    "Una interfaz de portal de miembros rediseñada que agrupa información de guarderías y accesos a microservicios en un dashboard."
  ]),
  "bcct-website": details([
    "Develop BCCT's website with a focus on user experience and search-oriented content.",
    "Custom frontend development with HTML5, CSS3 and JavaScript, integrated with WordPress content management and SEO work.",
    "A custom-coded BCCT website with WordPress content management, service information and contact entry points."
  ], [
    "Desarrollar el sitio web de BCCT con enfoque en experiencia de usuario y contenido orientado a búsquedas.",
    "Desarrollo frontend a medida con HTML5, CSS3 y JavaScript, integrado con gestión de contenidos en WordPress y trabajo de SEO.",
    "Un sitio web de BCCT desarrollado a medida, con gestión de contenidos en WordPress, información de servicios y accesos de contacto."
  ]),
  "bcct-daycare-directory": details([
    "Bring daycare discovery, search and filtering into a responsive directory.",
    "WordPress and JavaScript implementation for search and filters, with daycare listings and a map presented side by side.",
    "A responsive daycare directory featuring search, filters, listing cards and a map for browsing locations."
  ], [
    "Reunir la búsqueda y el filtrado de guarderías en un directorio adaptable a distintos dispositivos.",
    "Implementación en WordPress y JavaScript para búsqueda y filtros, con fichas de guarderías y un mapa presentados en paralelo.",
    "Un directorio responsivo de guarderías con búsqueda, filtros, tarjetas de establecimientos y un mapa para explorar ubicaciones."
  ]),
  "daycare-website-template": details([
    "Create a reusable website template for daycare providers.",
    "Custom WordPress theme design and development with CSS3 and responsive layouts for daycare information and imagery.",
    "A reusable WordPress template for daycare websites, with space for provider information, photographs and contact actions."
  ], [
    "Crear una plantilla web reutilizable para proveedores de cuidado infantil.",
    "Diseño y desarrollo de un tema personalizado de WordPress con CSS3 y composiciones responsivas para información e imágenes de guarderías.",
    "Una plantilla reutilizable de WordPress para guarderías, con espacios para información del establecimiento, fotografías y acciones de contacto."
  ]),
  "bcct-members-portal": details([
    "Provide a private member interface for managing daycare activities.",
    "Frontend development within WordPress, combining private member access with weekly activity planning views.",
    "A private BCCT portal for daycare activity management, including a weekly planning interface and activity cards."
  ], [
    "Ofrecer una interfaz privada para la gestión de actividades de guarderías por parte de los miembros.",
    "Desarrollo frontend en WordPress, combinando acceso privado para miembros con vistas de planeación semanal de actividades.",
    "Un portal privado de BCCT para gestionar actividades de guarderías, con una interfaz de planeación semanal y tarjetas de actividades."
  ]),
  "custom-wp-management-naska": details([
    "Present Naska Digital's training programs through custom WordPress pages.",
    "Web and multimedia design for program pages in WordPress, combining course information with supporting visual content.",
    "Custom WordPress program pages for Naska Digital, including the BIM supervision and auditing program presentation."
  ], [
    "Presentar los programas de formación de Naska Digital mediante páginas personalizadas de WordPress.",
    "Diseño web y multimedia de páginas de programas en WordPress, combinando información de los cursos con contenido visual de apoyo.",
    "Páginas personalizadas de WordPress para los programas de Naska Digital, incluida la presentación de BIM Interventoría, supervisión y auditoría."
  ]),
  "pedalea-a-la-mili-app": details([
    "Explore a mobile cycling experience that brings route information and emergency tools together.",
    "Mobile UX/UI design and prototyping in Figma for a cycling companion application.",
    "A Figma application prototype with cycling routes and emergency tools, presented through a dedicated mobile interface."
  ], [
    "Explorar una experiencia móvil para ciclistas que reúna información de rutas y herramientas de emergencia.",
    "Diseño UX/UI móvil y prototipado en Figma para una aplicación de acompañamiento a ciclistas.",
    "Un prototipo de aplicación en Figma con rutas para ciclistas y herramientas de emergencia, presentado mediante una interfaz móvil dedicada."
  ]),
  all4voicing: details([
    "Represent an audiovisual workflow for accessibility services through an interface prototype.",
    "UX design and workflow prototyping in Figma, with a video preview, editing controls and an audio timeline.",
    "An accessibility-services workflow prototype bringing video preview and audio editing controls into a single interface."
  ], [
    "Representar un flujo audiovisual para servicios de accesibilidad mediante un prototipo de interfaz.",
    "Diseño UX y prototipado de flujos en Figma, con vista previa de video, controles de edición y línea de tiempo de audio.",
    "Un prototipo de flujo para servicios de accesibilidad que reúne la vista previa de video y los controles de edición de audio en una interfaz."
  ]),
  estelar: details([
    "Explore game-based sensory interaction in the context of autism.",
    "UI/UX design in Figma and game development in Unity, with a focus on sensory interaction.",
    "A Unity game for sensory interaction and a Figma proposal prototype. The project presents a playful digital environment rather than claiming clinical outcomes."
  ], [
    "Explorar la interacción sensorial mediante un videojuego en el contexto del autismo.",
    "Diseño UI/UX en Figma y desarrollo de un videojuego en Unity, con enfoque en interacción sensorial.",
    "Un videojuego de interacción sensorial en Unity y un prototipo de propuesta en Figma. El proyecto presenta un entorno digital lúdico, sin atribuirle resultados clínicos."
  ]),
  contraentrega: details([
    "Turn collecting delivery boxes against the clock into an arcade game experience.",
    "Game development in Unreal Engine, combining box-collection mechanics with a time-based challenge.",
    "An arcade game published on itch.io, with box collection and a timed delivery challenge in a colorful 3D environment."
  ], [
    "Convertir la recolección de cajas de reparto contrarreloj en una experiencia de juego arcade.",
    "Desarrollo en Unreal Engine, combinando mecánicas de recolección de cajas con un desafío de tiempo.",
    "Un videojuego arcade publicado en itch.io, con recolección de cajas y un desafío de reparto contrarreloj en un entorno 3D colorido."
  ]),
  "kennedy-history-experience": details([
    "Bring the history of Kennedy's first house into an interactive digital experience.",
    "Unity development combining historical reconstruction, a 3D house environment and interactive storytelling.",
    "An interactive Unity experience about Kennedy's first house, with a reconstructed 3D environment and a project page on itch.io."
  ], [
    "Llevar la historia de la primera casa de Kennedy a una experiencia digital interactiva.",
    "Desarrollo en Unity que combina reconstrucción histórica, un entorno de vivienda en 3D y narrativa interactiva.",
    "Una experiencia interactiva en Unity sobre la primera casa de Kennedy, con un entorno reconstruido en 3D y una página del proyecto en itch.io."
  ]),
  "havamal-2d-animation": details([
    "Translate a Hávamál excerpt into an illustrated moving-image narrative.",
    "Illustration and 2D animation using Adobe Illustrator and After Effects.",
    "A finished 2D animated adaptation of a Hávamál excerpt, combining illustrated scenes with motion."
  ], [
    "Traducir un fragmento de Hávamál a una narrativa ilustrada en movimiento.",
    "Ilustración y animación 2D con Adobe Illustrator y After Effects.",
    "Una adaptación animada en 2D de un fragmento de Hávamál, que combina escenas ilustradas y movimiento."
  ]),
  "interview-carolina-garces-bim": details([
    "Communicate Carolina Garcés's perspective on BIM coordination and project work.",
    "Audiovisual production, video editing and motion graphics for an interview with the BIM Manager.",
    "An interview reel featuring Carolina Garcés, published on Instagram, about coordination in BIM projects."
  ], [
    "Comunicar la perspectiva de Carolina Garcés sobre coordinación BIM y trabajo en proyectos.",
    "Producción audiovisual, edición de video y motion graphics para una entrevista con la BIM Manager.",
    "Un reel de entrevista con Carolina Garcés, publicado en Instagram, sobre la coordinación en proyectos BIM."
  ]),
  "bim-supervision-diploma-launch": details([
    "Introduce a BIM diploma focused on construction supervision and project control.",
    "Video editing and motion graphics for an audiovisual diploma launch piece.",
    "A published launch piece for the BIM supervision diploma, presenting the training program through audiovisual communication."
  ], [
    "Presentar un diplomado BIM centrado en supervisión y control de proyectos de construcción.",
    "Edición de video y motion graphics para una pieza audiovisual de lanzamiento del diplomado.",
    "Una pieza publicada de lanzamiento del diplomado BIM Interventoría, que presenta el programa de formación mediante comunicación audiovisual."
  ]),
  "bim-infrastructure-diploma-launch": details([
    "Introduce the BIM infrastructure diploma and its international training context.",
    "Motion graphics, video editing and visual storytelling for the program's launch communication.",
    "An audiovisual launch piece for the BIM infrastructure diploma, published on Instagram."
  ], [
    "Presentar el diplomado BIM en infraestructura y su contexto de formación internacional.",
    "Motion graphics, edición de video y narrativa visual para la comunicación de lanzamiento del programa.",
    "Una pieza audiovisual de lanzamiento del diplomado BIM en infraestructura, publicada en Instagram."
  ]),
  "bim-training-challenges": details([
    "Communicate team training and certification topics related to ISO 19650 information management.",
    "Video editing and motion graphics for institutional audiovisual content about BIM training.",
    "A published video feature on BIM team certification and information management under ISO 19650."
  ], [
    "Comunicar temas de formación y certificación de equipos relacionados con la gestión de información bajo ISO 19650.",
    "Edición de video y motion graphics para contenido audiovisual institucional sobre formación BIM.",
    "Un video publicado sobre certificación de equipos BIM y gestión de la información bajo ISO 19650."
  ]),
  "bim-training-talk": details([
    "Present a talk on BIM information management and the experts participating in it.",
    "Graphic design and institutional visual communication, organizing the talk topic, date, regional schedules and registration invitation.",
    "A visual campaign for a BIM information-management talk, with event details and registration information."
  ], [
    "Presentar una charla sobre gestión de información BIM y los expertos que participan en ella.",
    "Diseño gráfico y comunicación visual institucional, organizando el tema, la fecha, los horarios por región y la invitación a inscribirse.",
    "Una campaña visual para una charla sobre gestión de información BIM, con los datos del evento y la información de inscripción."
  ]),
  "bim-certification-value": details([
    "Communicate BIM certification and its role in digital construction through editorial graphics.",
    "Editorial graphic design with Adobe Illustrator, combining program information, professional profiles and visual communication.",
    "An editorial carousel on BIM certification, published on Instagram, with visual content for the training program."
  ], [
    "Comunicar la certificación BIM y su papel en la construcción digital mediante piezas gráficas editoriales.",
    "Diseño gráfico editorial con Adobe Illustrator, combinando información del programa, perfiles profesionales y comunicación visual.",
    "Un carrusel editorial sobre certificación BIM, publicado en Instagram, con contenido visual para el programa de formación."
  ]),
  "case-study-david-aguilera": details([
    "Present Naska Digital graduate David Aguilera's experience with BIM in design and construction.",
    "Editorial design, visual storytelling and web publishing for a graduate case study.",
    "A published editorial case study about David Aguilera on Naska Digital's website, with supporting visual material."
  ], [
    "Presentar la experiencia de David Aguilera, egresado de Naska Digital, con BIM en diseño y construcción.",
    "Diseño editorial, narrativa visual y publicación web para un caso de estudio de un egresado.",
    "Un caso de estudio editorial sobre David Aguilera publicado en el sitio de Naska Digital, con material visual de apoyo."
  ]),
};

export function getProjectDetails(slug: string, language: Language): ProjectDetails {
  const entry = PROJECT_DETAILS[slug];
  if (!entry) throw new Error(`Missing verified project details for ${slug}`);
  return entry[language];
}
