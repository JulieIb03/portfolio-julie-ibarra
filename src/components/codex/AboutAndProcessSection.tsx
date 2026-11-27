import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getOriginalProfileCopy } from "@/data/original-profile";
import { useLanguage } from "@/i18n/LanguageProvider";

export function AboutAndProcessSection() {
  const { language, t } = useLanguage();
  const copy = getOriginalProfileCopy(language);
  const [revealed, setRevealed] = useState(true);
  const paragraph = copy["about.description"];
  const split = paragraph.lastIndexOf(". ") + 2;
  return (
    <section id="about" className="original-section scroll-mt-24">
      <div className="original-container original-about">
        <h2 className="original-section-title">{copy["about.title"]}</h2>
        <h3 className="original-about-heading">{copy["about.subtitle"]}</h3>
        <p className="original-about-copy">{paragraph.slice(0, split)}
          <AnimatePresence initial={false}>
            {revealed && <motion.span id="about-secondary" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>{paragraph.slice(split)}</motion.span>}
          </AnimatePresence>
        </p>
        <Button variant="ghost" onClick={() => setRevealed(value => !value)} aria-expanded={revealed} aria-controls="about-secondary" className="original-about-reveal">
          <span>{revealed ? t.about.hideButton : t.about.revealButton}</span>
          {revealed ? <Minus /> : <Plus />}
        </Button>
      </div>
    </section>
  );
}
