import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  GraduationCap,
  Layers3,
  Mail,
  MoveHorizontal,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import {
  getLocalizedEducation,
  getLocalizedExperience,
  getLocalizedSkills,
} from "@/data/profile-translations";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SectionHeading } from "./CodexOrnaments";

const PANEL_ICONS = [BriefcaseBusiness, GraduationCap, Layers3];

export function ChronicleAndContactSection() {
  return (
    <>
      <ExperienceSection />
      <ContactSection />
    </>
  );
}

export function ExperienceSection() {
  const { language, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const experience = getLocalizedExperience(language);
  const education = getLocalizedEducation(language);
  const skills = getLocalizedSkills(language);

  const goTo = (index: number) => {
    const bounded = Math.max(0, Math.min(2, index));
    setDirection(bounded >= activeIndex ? 1 : -1);
    setActiveIndex(bounded);
  };

  return (
    <section id="experience" className="scroll-mt-20 border-b border-border bg-surface/45 py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          chapter={t.experience.number}
          label={t.experience.eyebrow}
          title={t.experience.title}
          subtitle={t.experience.subtitle}
        />

        <div className="flex flex-col gap-5 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
          <div role="tablist" aria-label={t.experience.title} className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {t.experience.tabs.map((tab, index) => {
              const Icon = PANEL_ICONS[index] ?? Layers3;
              const selected = index === activeIndex;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  id={`experience-tab-${index}`}
                  aria-selected={selected}
                  aria-controls="experience-panel"
                  onClick={() => goTo(index)}
                  className={`flex items-center gap-3 rounded-full border px-4 py-3 text-left text-sm font-medium transition-all ${
                    selected
                      ? "border-text-primary bg-text-primary text-background"
                      : "border-border bg-background/40 text-text-secondary hover:border-text-secondary hover:text-text-primary"
                  }`}
                >
                  <Icon className="size-4 shrink-0" />
                  <span>{tab}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="mr-2 hidden items-center gap-2 text-xs text-text-secondary lg:flex">
              <MoveHorizontal className="size-4" />
              {t.experience.swipeHint}
            </span>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label={t.experience.previous}
              className="flex size-11 items-center justify-center rounded-full border border-border text-text-primary transition-colors hover:border-text-secondary disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === 2}
              aria-label={t.experience.next}
              className="flex size-11 items-center justify-center rounded-full border border-border text-text-primary transition-colors hover:border-text-secondary disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <span className="site-label whitespace-nowrap text-text-secondary">
            0{activeIndex + 1} / 03
          </span>
          <div className="h-px flex-1 overflow-hidden bg-border">
            <motion.div
              className="h-full origin-left bg-text-primary"
              animate={{ scaleX: (activeIndex + 1) / 3 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        <div className="relative mt-8 min-h-[420px] overflow-hidden">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={activeIndex}
              id="experience-panel"
              role="tabpanel"
              aria-labelledby={`experience-tab-${activeIndex}`}
              custom={direction}
              initial={{ opacity: 0, x: direction * 70 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -50 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if ((info.offset.x < -70 || info.velocity.x < -500) && activeIndex < 2) {
                  goTo(activeIndex + 1);
                } else if ((info.offset.x > 70 || info.velocity.x > 500) && activeIndex > 0) {
                  goTo(activeIndex - 1);
                }
              }}
              className="cursor-grab active:cursor-grabbing"
            >
              {activeIndex === 0 ? (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {experience.map((entry, index) => (
                    <article
                      key={`${entry.organization}-${entry.period}`}
                      className="flex min-h-64 flex-col rounded-2xl border border-border bg-background p-6 sm:p-7"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span className="site-label text-text-secondary">0{index + 1}</span>
                        <BriefcaseBusiness className="size-5 text-text-secondary" />
                      </div>
                      <p className="mt-8 text-sm font-medium text-text-secondary">{entry.organization}</p>
                      <h3 className="mt-2 text-2xl font-bold leading-tight tracking-[-0.035em] text-text-primary">
                        {entry.role}
                      </h3>
                      <p className="mt-3 text-sm text-text-secondary">{entry.period}</p>
                      <p className="mt-auto pt-7 text-xs italic text-text-secondary">
                        {t.experience.descriptionPending}
                      </p>
                    </article>
                  ))}
                </div>
              ) : null}

              {activeIndex === 1 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {education.map((entry) => (
                    <article
                      key={`${entry.institution}-${entry.credential}`}
                      className="flex min-h-64 flex-col rounded-2xl border border-border bg-background p-6 sm:p-8"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span className="site-label text-text-secondary">{entry.period}</span>
                        <GraduationCap className="size-5 text-text-secondary" />
                      </div>
                      <p className="mt-10 text-sm font-medium text-text-secondary">{entry.institution}</p>
                      <h3 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.035em] text-text-primary sm:text-3xl">
                        {entry.credential}
                      </h3>
                    </article>
                  ))}
                </div>
              ) : null}

              {activeIndex === 2 ? (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {skills.map((cluster) => (
                    <article
                      key={cluster.area}
                      className="flex min-h-64 flex-col rounded-2xl border border-border bg-background p-6 sm:p-7"
                    >
                      <Layers3 className="size-5 text-text-secondary" />
                      <h3 className="mt-8 text-2xl font-bold leading-tight tracking-[-0.035em] text-text-primary">
                        {cluster.area}
                      </h3>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {cluster.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-text-secondary"
                          >
                            {item === "Experience details pending" || item === "Detalles de experiencia pendientes"
                              ? `[${item}]`
                              : item}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { t } = useLanguage();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (![firstName, lastName, email, subject, message].every((value) => value.trim())) {
      setError(t.contact.required);
      setPrepared(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t.contact.invalidEmail);
      setPrepared(false);
      return;
    }
    setError("");
    setPrepared(true);
  };

  const socialLinks = PROFILE.socials;

  return (
    <section id="contact" className="scroll-mt-20 bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading chapter={t.contact.number} label={t.contact.eyebrow} title={t.contact.title} />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-text-secondary">{t.contact.subtitle}</p>
            <p className="mt-6 max-w-md leading-relaxed text-text-secondary">{t.contact.intro}</p>

            <div className="mt-12">
              <p className="site-label text-text-secondary">{t.contact.channels}</p>
              <div className="mt-5 border-t border-border">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center justify-between border-b border-border py-4 text-text-primary transition-colors hover:text-text-secondary"
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <Mail className="size-4" />
                    {t.contact.email}
                  </span>
                  <span className="flex items-center gap-3 text-sm text-text-secondary">
                    <span className="hidden sm:inline">{PROFILE.email}</span>
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border-b border-border py-4 text-sm font-medium text-text-primary transition-colors hover:text-text-secondary"
                  >
                    {link.label}
                    <ArrowUpRight className="size-4 text-text-secondary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:col-span-7 lg:p-10">
            {prepared ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[420px] flex-col items-start justify-center"
              >
                <span className="flex size-12 items-center justify-center rounded-full border border-border bg-background">
                  <Check className="size-5 text-text-primary" />
                </span>
                <h3 className="mt-7 text-3xl font-bold tracking-tight text-text-primary">{t.contact.prepared}</h3>
                <p className="mt-4 max-w-lg leading-relaxed text-text-secondary">{t.contact.notSent}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${firstName} ${lastName}\n${email}`)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-text-primary px-5 py-3 text-sm font-medium text-background"
                  >
                    <Mail className="size-4" />
                    {t.contact.openEmail}
                  </a>
                  <button
                    type="button"
                    onClick={() => setPrepared(false)}
                    className="rounded-full border border-border px-5 py-3 text-sm font-medium text-text-primary"
                  >
                    {t.contact.another}
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <ContactField
                    label={t.contact.firstName}
                    value={firstName}
                    onChange={setFirstName}
                    autoComplete="given-name"
                  />
                  <ContactField
                    label={t.contact.lastName}
                    value={lastName}
                    onChange={setLastName}
                    autoComplete="family-name"
                  />
                </div>
                <ContactField
                  label={t.contact.emailAddress}
                  value={email}
                  onChange={setEmail}
                  type="email"
                  autoComplete="email"
                />
                <ContactField
                  label={t.contact.subject}
                  value={subject}
                  onChange={setSubject}
                  placeholder={t.contact.subjectPlaceholder}
                />
                <label className="block">
                  <span className="site-label text-text-secondary">{t.contact.message}</span>
                  <textarea
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    rows={5}
                    className="mt-3 w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-base text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-text-secondary"
                  />
                </label>
                {error ? <p className="text-sm font-medium text-text-primary">{error}</p> : null}
                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-text-secondary">{t.contact.previewNote}</p>
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-text-primary px-6 py-3.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
                  >
                    {t.contact.send}
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <footer className="mt-24 flex flex-col gap-4 border-t border-border pt-7 text-xs text-text-secondary sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {t.footer.copyright}</span>
          <span>{t.footer.role}</span>
        </footer>
      </div>
    </section>
  );
}

function ContactField({
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="site-label text-text-secondary">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="mt-3 w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-text-secondary"
      />
    </label>
  );
}
