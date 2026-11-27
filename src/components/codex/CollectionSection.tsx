import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { DISCIPLINES, type DisciplineId } from "@/data/disciplines";
import { PROFILE } from "@/data/profile";
import { getProjectsByDiscipline } from "@/data/projects";
import { FourPointStar, SectionHeading } from "./CodexOrnaments";

interface CollectionSectionProps {
  onSelectDiscipline: (id: DisciplineId) => void;
}

export function CollectionSection({ onSelectDiscipline }: CollectionSectionProps) {
  return (
    <section id="collection" className="scroll-mt-16 border-t codex-hairline bg-ivory/55 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          chapter="01"
          label="The Collection"
          title="Six Creative &amp; Technological Disciplines"
          subtitle="A curated codex organizing multidisciplinary practice across interfaces, code, real-time worlds, moving image, art direction and emerging technology."
        />

        <div className="grid grid-cols-1 gap-px border codex-hairline bg-border md:grid-cols-2 lg:grid-cols-3">
          {DISCIPLINES.map((discipline, index) => {
            const items = getProjectsByDiscipline(discipline.id);
            const realCount = items.filter((p) => !p.isPlaceholderEntry).length;
            return (
              <motion.button
                key={discipline.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => onSelectDiscipline(discipline.id)}
                data-cursor="FILTER"
                className="group flex h-full flex-col justify-between bg-ivory p-7 text-left transition-colors duration-300 hover:bg-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-burgundy sm:p-8"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between border-b codex-hairline pb-4">
                    <span className="codex-label text-burgundy">
                      {discipline.number} — Folio {discipline.roman}
                    </span>
                    <span className="codex-label text-ink-muted">
                      {realCount > 0 ? `${realCount} ${realCount === 1 ? "Work" : "Works"}` : "Upcoming"}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl font-medium leading-tight text-ink transition-colors group-hover:text-burgundy">
                    {discipline.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {discipline.summary}
                  </p>
                </div>

                <div className="mt-8">
                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {discipline.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="border codex-hairline bg-parchment/70 px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t codex-hairline pt-4 text-xs font-medium uppercase tracking-widest text-burgundy">
                    <span>Inspect chapter</span>
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-10 border codex-hairline bg-parchment p-6 sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center border border-burgundy/40 bg-ivory text-burgundy">
                <Compass className="size-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 codex-label text-burgundy">
                  <FourPointStar className="size-2.5" />
                  <span>{PROFILE.transversalCapability.label}</span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-medium text-ink sm:text-3xl">
                  {PROFILE.transversalCapability.title}
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
                  {PROFILE.transversalCapability.description}
                </p>
              </div>
            </div>
            <div className="shrink-0 codex-label border-t codex-hairline pt-3 text-ink-muted md:border-t-0 md:border-l md:pt-0 md:pl-6">
              Agile · Scrum · Delivery
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}