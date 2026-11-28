# Cómo agregar un proyecto nuevo al portafolio

Esta guía es solo para el código del proyecto: no se publica ni se ve en la web.

Los proyectos **no** están en una base de datos ni en un panel admin. Viven en archivos
dentro de `src/data/`. Agregar uno = agregar una entrada en esos archivos. No hace falta
tocar componentes ni crear una página nueva: la ruta `/work/tu-slug` se genera sola.

## Archivos que intervienen

| Archivo | Para qué sirve |
|---|---|
| `src/assets/images/` | El archivo PNG/JPG original del proyecto (la imagen real, no un enlace). |
| `src/data/project-images.ts` | Importa cada imagen y le da una clave con nombre. |
| `src/data/projects.ts` | La lista `PROJECTS`: un objeto por proyecto (título, rol, resumen, tecnologías, portada, galería, enlaces). |
| `src/data/project-details.ts` | Reto, enfoque y entregables en inglés y español, por `slug`. |
| `src/data/project-translations.ts` | La versión en español del título, rol, resumen, tecnologías y pies de galería. |
| `src/data/portfolio-categories.ts` | Decide en qué categorías públicas aparece (Ver todos, UX/UI, Desarrollo Web, etc.). |

## Paso a paso

### 1. Subir la imagen

Guarda el archivo en `src/assets/images/` con su nombre real, por ejemplo `miProyecto.png`.
Luego, en `src/data/project-images.ts`, agrega el import y su clave:

```ts
import miProyecto from "@/assets/images/miProyecto.png";

export const PROJECT_IMAGES = {
  // ...las claves existentes
  miProyecto: miProyecto,
} as const;
```

### 2. Escribir el contenido editorial

En `src/data/project-details.ts`, dentro de `PROJECT_DETAILS`, agrega la entrada con el
mismo `slug` que vas a usar. Son tres frases en inglés y las mismas tres en español:
reto, enfoque, entregables.

```ts
"mi-proyecto": details([
  "Qué problema o necesidad abordaba el trabajo.",
  "Cómo se hizo: herramientas, entregables, piezas concretas.",
  "Qué se entregó (sin métricas de desempeño no verificadas)."
], [
  "Qué problema o necesidad abordaba el trabajo.",
  "Cómo se hizo: herramientas, entregables, piezas concretas.",
  "Qué se entregó."
]),
```

Sin esta entrada la app lanza un error: `getProjectDetails` exige que el `slug` exista.

### 3. Traducir al español

En `src/data/project-translations.ts`, dentro de `PROJECT_TRANSLATIONS_ES`, agrega:

```ts
"mi-proyecto": {
  title: "Mi Proyecto",
  role: "Diseñadora UI",
  summary: "Resumen corto en español.",
  externalLabel: "Abrir prototipo en Figma",
  technologies: ["Figma", "Diseño de interfaces"],
  galleryCaptions: ["Pie de foto de la imagen de galería."],
},
```

### 4. Agregar el proyecto a la lista

En `src/data/projects.ts`, dentro del arreglo `PROJECTS`, copia una entrada existente y
adapta sus campos:

```ts
{
  slug: "mi-proyecto",
  title: "Mi Proyecto",
  primaryDiscipline: "digital-experiences",
  disciplines: ["digital-experiences", "creative-development"],
  coverImage: PROJECT_IMAGES.miProyecto,
  externalUrl: "https://...",              // opcional: enlace al trabajo
  externalLabel: "Open Figma Prototype",   // opcional: texto del botón
  featured: true,                          // opcional: destacarlo
  year: "2026",                            // deja "" si prefieres no mostrar año
  role: "UI Designer",
  summary: "Short one-line summary.",
  challenge: getProjectDetails("mi-proyecto", "en").challenge,
  approach: getProjectDetails("mi-proyecto", "en").approach,
  technologies: ["Figma", "UI Design"],
  outcomes: getProjectDetails("mi-proyecto", "en").outcomes,
  gallery: [
    { type: "image", src: PROJECT_IMAGES.miProyecto, caption: "Mi Proyecto interface." },
  ],
},
```

`primaryDiscipline` es una sola de estas seis (define la categoría "principal" del caso):
`digital-experiences`, `creative-development`, `immersive-interactive`,
`motion-moving-image`, `visual-design`, `creative-tech-ai`.
`disciplines` puede listar varias: de ahí salen los filtros públicos.

### 5. Decidir en qué categorías aparece

Las seis categorías públicas (`all`, `ux-ui-web`, `web-development`, `games-interactive`,
`multimedia-graphic`, `video-motion`) se calculan en `getPortfolioProjects` de
`src/data/portfolio-categories.ts` a partir de `disciplines`:

- **UX/UI & Web Design** → si `disciplines` incluye `digital-experiences`
- **Web Development** → si `primaryDiscipline` es `creative-development`
- **Games & Interactive** → si `disciplines` incluye `immersive-interactive`
- **Multimedia & Graphic** → si `disciplines` incluye `visual-design` o `motion-moving-image`
- **Video & Motion** → si `disciplines` incluye `motion-moving-image`
- **See All** → todos los proyectos

Si el proyecto no encaja en ninguna regla pero quieres mostrarlo en una categoría, agrega su
`slug` a la lista explícita de esa categoría, como ya está hecho con `bcct-website` y
`bcct-daycare-directory` en UX/UI. Un proyecto puede estar en varias categorías.

### 6. Ajustar las pruebas que cuentan proyectos

Hay pruebas que verifican cantidades y listas exactas; al agregar un proyecto fallan hasta
actualizarlas:

- `src/test/portfolio-codex.test.ts` → el conteo de proyectos verificados (hoy 22) y que
  todo proyecto tenga su traducción en español.
- `src/test/portfolio-filters.test.ts` → el conteo de "See All" y las listas de `slug` de
  cada categoría.
- `src/test/project-images.test.ts` → cantidad de PNG en `src/assets/images`, cantidad de
  claves de `PROJECT_IMAGES` y, si corresponde, la tabla `MIGRATED_PROJECT_IMAGES`.

Después corre `bunx vitest run` y revisa que todo quede en verde.

## Detalles útiles

- **Año**: `year: ""` oculta la fila de año en la página del caso.
- **Galería**: acepta varios elementos; los videos van como `{ type: "video-link", src: "https://...", caption: "..." }`.
- **Enlace externo**: `externalUrl` + `externalLabel`; si no hay enlace, omite ambos campos.
- **Borradores**: hoy no existe una marca para "guardado pero no visible". `isPlaceholderEntry`
  oculta la entrada de las cinco categorías filtradas, pero "See All" sí la muestra. Si
  quieres un estado de borrador real, hay que agregarlo.
- **Idioma**: el inglés es la copia base en `projects.ts`; el español se aplica con
  `localizeProject` desde `project-translations.ts`. La ruta nunca cambia.
