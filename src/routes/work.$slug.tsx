import { useEffect } from "react";
import { Link, notFound, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { localizeCategory } from "@/data/category-translations";
import { DISCIPLINE_MAP } from "@/data/disciplines";
import { PROJECTS, getProjectBySlug, type ProjectMediaItem } from "@/data/projects";
import { localizeProject } from "@/data/project-translations";
import { useLanguage } from "@/i18n/LanguageProvider";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) throw notFound();
    return { slug: project.slug };
  },
  head: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    const image = project && !project.isPlaceholderEntry ? project.coverImage : undefined;
    return {
      meta: [
        { title: project ? `${project.title} — Julie Ibarra` : "Project — Julie Ibarra" },
        { name: "description", content: project?.summary ?? "Project by Julie Ibarra." },
        { property: "og:title", content: project ? `${project.title} — Julie Ibarra` : "Julie Ibarra" },
        { property: "og:description", content: project?.summary ?? "Project by Julie Ibarra." },
        { property: "og:type", content: "article" },
        ...(image
          ? [
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
            ]
          : []),
        { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
      ],
    };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { slug } = Route.useLoaderData();
  const { language, t } = useLanguage();
  const baseProject = getProjectBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!baseProject) return null;

  const project = localizeProject(baseProject, language);
  const baseCategory = DISCIPLINE_MAP[project.primaryDiscipline];
  const category = localizeCategory(baseCategory, language);
  const currentIndex = PROJECTS.findIndex((entry) => entry.slug === project.slug);
  const previousProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : undefined;
  const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : undefined;

  return (
    <main className="flex-1 bg-background pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          hash="works"
          className="group inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          {t.caseStudy.back}
        </Link>

        <header className="mt-12 grid gap-8 border-b border-border pb-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="site-label text-text-secondary">{category.title}</p>
            <h1 className="mt-5 max-w-5xl text-[clamp(3rem,7vw,7rem)] font-bold leading-[0.94] tracking-[-0.06em] text-text-primary">
              {project.title}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-text-secondary sm:text-xl">{project.summary}</p>
          </div>
          <dl className="grid grid-cols-2 gap-5 self-end lg:col-span-4 lg:grid-cols-1">
            <div className="border-t border-border pt-4">
              <dt className="site-label text-text-secondary">{t.caseStudy.year}</dt>
              <dd className="mt-2 text-sm font-medium text-text-primary">{project.year}</dd>
            </div>
            <div className="border-t border-border pt-4">
              <dt className="site-label text-text-secondary">{t.caseStudy.role}</dt>
              <dd className="mt-2 text-sm font-medium leading-relaxed text-text-primary">{project.role}</dd>
            </div>
          </dl>
        </header>

        {project.gallery[0] ? (
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-surface">
            <img src={project.gallery[0].src} alt={project.gallery[0].caption || project.title} className="h-auto max-h-[760px] w-full object-contain" />
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface p-12 text-text-secondary">
            {t.caseStudy.mediaPlaceholder}
          </div>
        )}

        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:gap-16">
          <CaseSection number="01" title={t.caseStudy.challenge} body={project.challenge} />
          <CaseSection number="02" title={t.caseStudy.approach} body={project.approach} />
        </div>

        <section className="mt-14 border-t border-border pt-8">
          <p className="site-label text-text-secondary">03</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary">{t.caseStudy.technologies}</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span key={technology} className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary">
                {technology}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-14">
          <CaseSection number="04" title={t.caseStudy.outcomes} body={project.outcomes} />
        </div>

        {project.gallery.length > 1 ? (
          <section className="mt-16 border-t border-border pt-8">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary">{t.caseStudy.gallery}</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {project.gallery.slice(1).map((media) => (
                <MediaFigure key={media.src} media={media} videoLabel={t.caseStudy.watchVideo} />
              ))}
            </div>
          </section>
        ) : null}

        {project.externalUrl ? (
          <a
            href={project.externalUrl}
            target="_blank"
            rel="noreferrer"
            className="group mt-14 inline-flex items-center gap-3 rounded-full bg-text-primary px-6 py-3.5 text-sm font-medium text-background"
          >
            {project.externalLabel ?? t.caseStudy.openProject}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        ) : null}

        <p className="mt-10 max-w-xl text-xs leading-relaxed text-text-secondary">{t.caseStudy.note}</p>

        <nav aria-label="Project navigation" className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          <ProjectNavigation
            direction="previous"
            label={t.caseStudy.previous}
            slug={previousProject?.slug}
            title={previousProject ? localizeProject(previousProject, language).title : "—"}
          />
          <ProjectNavigation
            direction="next"
            label={t.caseStudy.next}
            slug={nextProject?.slug}
            title={nextProject ? localizeProject(nextProject, language).title : "—"}
          />
        </nav>
      </div>
    </main>
  );
}

function CaseSection({ number, title, body }: { number: string; title: string; body: string }) {
  return (
    <section className="border-t border-border pt-6">
      <p className="site-label text-text-secondary">{number}</p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary">{title}</h2>
      <p className="mt-5 leading-relaxed text-text-secondary">{body}</p>
    </section>
  );
}

function MediaFigure({ media, videoLabel }: { media: ProjectMediaItem; videoLabel: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-surface">
      {media.type === "video-link" ? (
        <a href={media.src} target="_blank" rel="noreferrer" className="flex aspect-video items-center justify-center gap-3 text-sm font-medium text-text-primary">
          <Play className="size-5" /> {videoLabel}
        </a>
      ) : (
        <img src={media.src} alt={media.caption} loading="lazy" className="w-full object-cover" />
      )}
      {media.caption ? <figcaption className="border-t border-border p-4 text-sm text-text-secondary">{media.caption}</figcaption> : null}
    </figure>
  );
}

function ProjectNavigation({
  direction,
  label,
  slug,
  title,
}: {
  direction: "previous" | "next";
  label: string;
  slug: string | undefined;
  title: string;
}) {
  const content = (
    <>
      <span className="site-label text-text-secondary">{label}</span>
      <span className="mt-3 flex items-center gap-3 text-xl font-bold tracking-tight text-text-primary">
        {direction === "previous" ? <ArrowLeft className="size-4 shrink-0" /> : null}
        {title}
        {direction === "next" ? <ArrowRight className="size-4 shrink-0" /> : null}
      </span>
    </>
  );

  return slug ? (
    <Link to="/work/$slug" params={{ slug }} className="bg-surface p-6 transition-colors hover:bg-surface-elevated sm:p-8">
      {content}
    </Link>
  ) : (
    <div className="bg-surface p-6 opacity-40 sm:p-8">{content}</div>
  );
}
