import { getOriginalProfileCopy } from "@/data/original-profile";
import { useLanguage } from "@/i18n/LanguageProvider";

export function AboutAndProcessSection() {
  const { language, t } = useLanguage();
  const copy = getOriginalProfileCopy(language);
  const paragraph = copy["about.description"];
  const split = paragraph.lastIndexOf(". ") + 2;
  return (
    <section id="about" className="original-section scroll-mt-24">
      <div className="original-container original-about">
        <h2 className="original-section-title">{copy["about.title"]}</h2>
        <h3 className="original-about-heading">{copy["about.subtitle"]}</h3>
        <p className="original-about-copy">{paragraph.slice(0, split)}</p>
        <aside className="original-personal-note" aria-labelledby="personal-note-title">
          <h4 id="personal-note-title" className="font-display text-sm font-bold text-burgundy-text">{t.about.personalNote}</h4>
          <p className="original-about-copy mt-3">{paragraph.slice(split)}</p>
        </aside>
      </div>
    </section>
  );
}
