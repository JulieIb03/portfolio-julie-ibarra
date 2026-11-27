import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Film } from "lucide-react";
import codexAiPlate from "@/assets/codex-ai-plate.png";
import { DISCIPLINE_MAP } from "@/data/disciplines";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { ChapterDivider, FourPointStar } from "@/components/codex/CodexOrnaments";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) {
      throw notFound();
    }
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    if (!project) {
      return {
        meta: [
          { title: "Case Study Unavailable — Julie Ibarra" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const meta: Array<Record<string, string>> = [
      { title: `${project.title} — Case Study · Julie Ibarra` },
      { name: "description", content: project.summary },
      { property: "og:title", content: `${project.title} — Julie Ibarra` },
      { property: "og:description", content: project.summary },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ];
    if (project.coverImage.startsWith("https://")) {
      meta.push({ property: "og:image", content: project.coverImage });
      meta.push({ name: "twitter:image", content: project.coverImage });
    }
    return { meta };
  },
  component: WorkCaseStudyPage,
});

function WorkCaseStudyPage() {
  const { project } = Route.useLoaderData();
  const discipline = DISCIPLINE_MAP[project.primaryDiscipline];
  const index = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = index > 0 ? PROJECTS[index - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject = index >= 0 && index < PROJECTS.length - 1 ? PROJECTS[index + 1] : PROJECTS[0];
  const coverSrc = project.coverImage || codexAiPlate;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-parchment pt-24 pb-20 text-ink sm:pt-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b codex-hairline pb-5">
          <Link
            to="/"
            hash="works"
            className="inline-flex items-center gap-2 codex-label text-ink-muted transition-colors hover:text-burgundy"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to Selected Works</span>
          </Link>
          <div className="flex items-center gap-2.5 codex-label text-burgundy">
            <FourPointStar className="size-2.5" />
            <span>
              Folio {discipline.number} — {discipline.title}
            </span>
          </div>
        </div>

        <header className="mb-10">
          <h1 className="font-display text-5xl font-medium leading-[1.02] text-ink sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-muted">{project.summary}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {project.externalUrl ? (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-burgundy bg-burgundy px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-burgundy-deep"
              >
                <span>{project.externalLabel ?? "Open Live Project"}</span>
                <ExternalLink className="size-4" />
              </a>
            ) : null}
          </div>
        </header>

        <figure className="overflow-hidden border codex-hairline bg-ivory p-3 codex-shadow-folio sm:p-4">
          <div className="overflow-hidden border codex-hairline bg-parchment-deep">
            <img src={coverSrc} alt={project.title} className="aspect-video w-full object-cover" />
          </div>
          <figcaption className="mt-3 flex items-center justify-between codex-label text-ink-muted">
            <span>Primary Plate · {project.title}</span>
            <span>{discipline.roman}</span>
          </figcaption>
        </figure>

        <dl className="mt-10 grid grid-cols-1 gap-6 border-y codex-hairline py-7 sm:grid-cols-3">
          <div>
            <dt className="codex-label text-burgundy">Category</dt>
            <dd className="mt-1.5 text-sm font-medium text-ink">
              {project.disciplines.map((id) => DISCIPLINE_MAP[id].title).join(" · ")}
            </dd>
          </div>
          <div>
            <dt className="codex-label text-burgundy">Year</dt>
            <dd
              className={`mt-1.5 text-sm ${project.yearIsPlaceholder ? "italic text-ink-muted" : "font-medium text-ink"}`}
            >
              {project.year}
            </dd>
          </div>
          <div>
            <dt className="codex-label text-burgundy">My Role</dt>
            <dd
              className={`mt-1.5 text-sm ${project.roleIsPlaceholder ? "italic text-ink-muted" : "font-medium text-ink"}`}
            >
              {project.role}
            </dd>
          </div>
        </dl>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <section className="border codex-hairline bg-ivory p-7">
            <h2 className="codex-label text-burgundy">01 · The Challenge</h2>
            <p className="mt-3 text-base leading-relaxed italic text-ink-muted">{project.challenge}</p>
          </section>
          <section className="border codex-hairline bg-ivory p-7">
            <h2 className="codex-label text-burgundy">02 · Creative &amp; Technical Approach</h2>
            <p className="mt-3 text-base leading-relaxed italic text-ink-muted">{project.approach}</p>
          </section>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <section className="border codex-hairline bg-ivory p-7">
            <h2 className="codex-label text-burgundy">03 · Technologies Used</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border codex-hairline bg-parchment px-3 py-1.5 font-mono text-xs text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
          <section className="border codex-hairline bg-ivory p-7">
            <h2 className="codex-label text-burgundy">04 · Outcomes &amp; Measurable Results</h2>
            <p className="mt-3 text-base leading-relaxed italic text-ink-muted">{project.outcomes}</p>
          </section>
        </div>

        <section className="mt-12">
          <ChapterDivider roman="GALLERY" label="Media & Documentation" />
          {project.gallery.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6">
              {project.gallery.map((media) => (
                <figure key={media.src} className="border codex-hairline bg-ivory p-4">
                  <img
                    src={media.src}
                    alt={media.caption}
                    loading="lazy"
                    className="aspect-video w-full border codex-hairline object-cover"
                  />
                  <figcaption className="mt-3 flex items-center justify-between text-sm text-ink-muted">
                    <span>{media.caption}</span>
                    {media.type === "video-link" && project.externalUrl ? (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 codex-label text-burgundy hover:underline"
                      >
                        <Film className="size-3.5" />
                        <span>Watch Video</span>
                      </a>
                    ) : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-dashed border-burgundy/40 bg-ivory/70 p-8 text-center text-sm italic text-ink-muted">
              [Placeholder — Add screenshots, interactive embeds, or video clips for this case study.]
            </div>
          )}
        </section>

        <nav
          aria-label="Adjacent case studies"
          className="mt-14 grid grid-cols-1 gap-4 border-t codex-hairline pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              to="/work/$slug"
              params={{ slug: prevProject.slug }}
              className="group border codex-hairline bg-ivory p-5 transition-colors hover:border-burgundy"
            >
              <span className="inline-flex items-center gap-1.5 codex-label text-ink-muted">
                <ArrowLeft className="size-3" />
                <span>Previous Folio</span>
              </span>
              <span className="mt-1 block font-display text-2xl font-medium text-ink group-hover:text-burgundy">
                {prevProject.title}
              </span>
            </Link>
          ) : null}
          {nextProject ? (
            <Link
              to="/work/$slug"
              params={{ slug: nextProject.slug }}
              className="group border codex-hairline bg-ivory p-5 text-right transition-colors hover:border-burgundy"
            >
              <span className="inline-flex items-center gap-1.5 codex-label text-ink-muted">
                <span>Next Folio</span>
                <ArrowRight className="size-3" />
              </span>
              <span className="mt-1 block font-display text-2xl font-medium text-ink group-hover:text-burgundy">
                {nextProject.title}
              </span>
            </Link>
          ) : null}
        </nav>
      </div>
    </motion.article>
  );
}