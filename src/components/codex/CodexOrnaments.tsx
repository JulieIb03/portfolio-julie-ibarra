import type { ReactNode } from "react";

export function FourPointStar({ className = "size-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 1.5C13.1 7.4 16.6 10.9 22.5 12C16.6 13.1 13.1 16.6 12 22.5C10.9 16.6 7.4 13.1 1.5 12C7.4 10.9 10.9 7.4 12 1.5Z" />
    </svg>
  );
}

export function ChapterDivider({ roman, label }: { roman: string; label?: string }) {
  return (
    <div className="flex items-center gap-4 text-ink-muted" aria-hidden="true">
      <span className="h-px flex-1 bg-border" />
      <div className="flex items-center gap-2.5 codex-label text-burgundy">
        <FourPointStar className="size-2.5" />
        <span>{roman}</span>
        {label ? <span className="text-ink-muted">· {label}</span> : null}
        <FourPointStar className="size-2.5" />
      </div>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

interface SectionHeadingProps {
  chapter: string;
  label: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export function SectionHeading({ chapter, label, title, subtitle, action }: SectionHeadingProps) {
  return (
    <div className="mb-12 border-b codex-hairline pb-8 md:mb-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <div className="mb-3 flex items-center gap-3 codex-label text-burgundy">
            <span>Chapter {chapter}</span>
            <FourPointStar className="size-2.5" />
            <span className="text-ink-muted">{label}</span>
          </div>
          <h2 className="font-display text-4xl font-medium leading-[1.06] text-ink sm:text-5xl md:text-6xl">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
              {subtitle}
            </p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </div>
  );
}