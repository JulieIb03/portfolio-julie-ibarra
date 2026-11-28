import { getOriginalProfileCopy } from "@/data/original-profile";
import { useLanguage } from "@/i18n/LanguageProvider";

export function AboutAndProcessSection() {
  const { language } = useLanguage();
  const copy = getOriginalProfileCopy(language);
  const paragraph = copy["about.description"];
  const split = paragraph.lastIndexOf(". ") + 2;
  return (
    <section id="about" className="original-section scroll-mt-24">
      <div className="original-container original-about">
        <h2 className="original-section-title">{copy["about.title"]}</h2>
        <h3 className="original-about-heading">{copy["about.subtitle"]}</h3>
        <p className="original-about-copy">{paragraph.slice(0, split)}</p>
        <aside className="original-personal-note">
          <p className="original-about-copy">{paragraph.slice(split)}</p>
        </aside>
      </div>
    </section>
  );
}
