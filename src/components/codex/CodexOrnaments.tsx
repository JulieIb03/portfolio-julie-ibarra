export function FourPointStar({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="3" fill="currentColor" />
      <path d="M20 2V38M2 20H38" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function BotanicalAccent({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 360" fill="none" className={className} aria-hidden="true">
      <path d="M42 344C78 270 97 197 105 38M80 268C126 226 157 183 181 118M96 191C67 157 53 126 50 92" stroke="currentColor" strokeWidth="1.2" />
      <path d="M104 116C127 90 151 86 166 91C154 116 132 129 104 116ZM83 245C55 220 34 217 18 224C31 248 55 258 83 245ZM131 211C160 189 187 189 204 198C187 222 160 229 131 211ZM68 149C46 124 29 119 15 124C24 146 43 158 68 149Z" stroke="currentColor" strokeWidth="1" />
      <path d="M181 119C183 87 199 67 222 57C229 82 216 108 181 119ZM105 39C89 20 89 7 96 0C113 10 118 24 105 39Z" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function SectionHeading({
  chapter,
  label,
  title,
  subtitle,
}: {
  chapter: string;
  label: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="mb-6 flex items-center gap-3 site-label text-text-secondary">
        <span>{chapter}</span>
        <span className="h-px w-8 bg-border" />
        <span>{label}</span>
      </div>
      <h2 className="max-w-4xl text-[clamp(2.25rem,5vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.05em] text-text-primary">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export function ChapterDivider({ roman, label }: { roman: string; label: string }) {
  return (
    <div className="flex items-center gap-4 border-t border-border pt-5 site-label text-text-secondary">
      <span>{roman}</span>
      <span>{label}</span>
    </div>
  );
}
