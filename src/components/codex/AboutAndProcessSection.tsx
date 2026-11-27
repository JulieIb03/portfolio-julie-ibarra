import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, Minus, Plus } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { BotanicalAccent, SectionHeading } from "./CodexOrnaments";

export function AboutAndProcessSection() {
  const { t } = useLanguage();
  const [revealed, setRevealed] = useState(false);

  return (
    <section id="about" className="scroll-mt-20 border-b border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading chapter={t.about.number} label={t.about.eyebrow} title={t.about.title} />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="max-w-xl text-lg leading-[1.8] text-text-secondary sm:text-xl">
              {t.about.paragraph}
            </p>
            <div className="mt-10 flex items-center gap-4 text-sm font-medium text-text-primary">
              <ArrowDownRight className="size-5 text-text-secondary" />
              <span>{t.about.cardEyebrow}</span>
            </div>
          </div>

          <motion.div
            onHoverStart={() => setRevealed(true)}
            className="relative overflow-hidden rounded-2xl border border-border bg-surface p-7 sm:p-10 lg:col-span-7"
          >
            <BotanicalAccent className="absolute -right-5 -top-12 h-72 rotate-12 text-burgundy/70" />
            <div className="relative z-10 flex min-h-[340px] flex-col justify-between">
              <div>
                <p className="site-label text-text-secondary">{t.about.cardEyebrow}</p>
                <h3 className="mt-6 max-w-lg text-3xl font-bold leading-tight tracking-[-0.04em] text-text-primary sm:text-4xl">
                  {t.about.cardTitle}
                </h3>
                <p className="mt-5 max-w-md leading-relaxed text-text-secondary">{t.about.cardText}</p>
              </div>

              <button
                type="button"
                onClick={() => setRevealed((current) => !current)}
                aria-expanded={revealed}
                aria-controls="about-personal-note"
                className="mt-10 flex w-full items-center justify-between border-t border-border pt-5 text-left text-sm font-medium text-text-primary transition-colors hover:text-text-secondary"
              >
                <span>{revealed ? t.about.hideButton : t.about.revealButton}</span>
                <span className="flex size-9 items-center justify-center rounded-full border border-border">
                  {revealed ? <Minus className="size-4" /> : <Plus className="size-4" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {revealed ? (
                  <motion.div
                    id="about-personal-note"
                    initial={{ opacity: 0, height: 0, y: 10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: 8 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-7 rounded-xl border border-border bg-background/70 p-6">
                      <h4 className="text-lg font-bold tracking-tight text-text-primary">{t.about.detailTitle}</h4>
                      <p className="mt-3 leading-relaxed text-text-secondary">{t.about.detail}</p>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-border pt-8 md:grid-cols-12 md:gap-10">
          <p className="site-label text-text-secondary md:col-span-3">{t.about.transversalLabel}</p>
          <h3 className="text-xl font-bold tracking-tight text-text-primary md:col-span-4">
            {t.about.transversalTitle}
          </h3>
          <p className="leading-relaxed text-text-secondary md:col-span-5">{t.about.transversalText}</p>
        </div>
      </div>
    </section>
  );
}
