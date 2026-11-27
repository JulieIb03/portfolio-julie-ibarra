import { motion } from "framer-motion";
import { PERSONAL_SKILLS, PROCESS_STEPS, PROFESSIONAL_SKILLS, PROFILE } from "@/data/profile";
import { ChapterDivider, FourPointStar, SectionHeading } from "./CodexOrnaments";

export function AboutAndProcessSection() {
  return (
    <>
      {/* 03 — ABOUT THE CREATOR */}
      <section id="about" className="scroll-mt-16 border-t codex-hairline bg-ivory/65 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            chapter="03"
            label="About the Creator"
            title={PROFILE.aboutHeading}
          />

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="relative border codex-hairline bg-parchment p-4 codex-shadow-folio">
                <div className="overflow-hidden border codex-hairline bg-parchment-deep">
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Portrait of Julie Ibarra, Multimedia Engineer and Creative Technologist"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between border-t codex-hairline pt-3">
                  <span className="codex-label text-burgundy">Julie Ibarra</span>
                  <span className="codex-label text-ink-muted">Multimedia Engineer</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
                {PROFILE.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 border-t codex-hairline pt-8">
                <div className="mb-5 flex items-center gap-2.5 codex-label text-burgundy">
                  <FourPointStar className="size-2.5" />
                  <span>Index of Craft &amp; Capabilities</span>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {PROFESSIONAL_SKILLS.map((cluster) => (
                    <div key={cluster.area} className="border-t codex-hairline pt-4">
                      <h3 className="font-display text-2xl font-medium text-ink">{cluster.area}</h3>
                      <p className="mt-2 font-mono text-xs leading-relaxed text-ink-muted">
                        {cluster.items.join(" · ")}
                      </p>
                    </div>
                  ))}
                  <div className="border-t codex-hairline pt-4">
                    <h3 className="font-display text-2xl font-medium text-ink">Personal Practice</h3>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-ink-muted">
                      {PERSONAL_SKILLS.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — MY PROCESS */}
      <section id="process" className="scroll-mt-16 border-t codex-hairline bg-parchment py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            chapter="04"
            label="My Process"
            title="From Concept to Multidisciplinary Execution"
            subtitle="Moving seamlessly between research, interface architecture, full-stack engineering, audiovisual storytelling and technical coordination."
          />

          <div className="grid grid-cols-1 gap-px border codex-hairline bg-border md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between bg-ivory p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between border-b codex-hairline pb-4">
                    <span className="font-display text-4xl font-medium italic text-burgundy">
                      {step.number}
                    </span>
                    <FourPointStar className="size-3 text-antique-rose" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{step.description}</p>
                </div>
                <div className="mt-8 border-t codex-hairline pt-4 font-mono text-[11px] uppercase tracking-wider text-burgundy">
                  {step.focus}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-14">
            <ChapterDivider roman="V" label="Chronicle" />
          </div>
        </div>
      </section>
    </>
  );
}