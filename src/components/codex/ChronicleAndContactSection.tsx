import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  Minus,
  Plus,
} from "lucide-react";
import { PROFILE, EXPERIENCE, EDUCATION } from "@/data/profile";
import { getOriginalProfileCopy, ORIGINAL_PERSONAL_LEVELS, ORIGINAL_PROFESSIONAL_LEVELS } from "@/data/original-profile";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SectionHeading } from "./CodexOrnaments";
import { useServerFn } from "@tanstack/react-start";
import { sendContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact";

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
  const copy = getOriginalProfileCopy(language);
  const [activeIndex, setActiveIndex] = useState(0);
  const [skillGroup, setSkillGroup] = useState<"professional" | "personal">("professional");
  const panels = ["experience", "education", "skills"] as const;
  const panel = panels[activeIndex] ?? "experience";
  const goTo = (index: number) => setActiveIndex((index + panels.length) % panels.length);
  const subtitles = panel === "education" ? [1, 2] : [1, 2, 3];
  const experience = EXPERIENCE.map(entry => ({ name: entry.organization, detail: copy[entry.resumeCopyKey] }));
  const education = EDUCATION.map((entry, index) => ({ name: entry.institution, detail: copy[`resume.education.item${index + 1}` as keyof typeof copy] }));
  return (
    <section id="experience" className="original-section scroll-mt-24">
      <div className="original-container original-resume" onKeyDown={event => {
        if (event.key === "ArrowRight") { event.preventDefault(); goTo(activeIndex + 1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); goTo(activeIndex - 1); }
      }}>
        <h2 className="original-section-title">{copy["resume.title"]}</h2>
        <div role="tablist" aria-label={copy["resume.title"]} className="original-resume-tabs">
          {panels.map((name, index) => (
            <Button
              key={name}
              variant="ghost"
              role="tab"
              id={`resume-tab-${name}`}
              aria-selected={activeIndex === index}
              aria-controls="original-resume-panel"
              onClick={() => goTo(index)}
              className="original-resume-tab"
            >
              {activeIndex === index ? <span className="original-resume-tab-dot" aria-hidden="true" /> : null}
              <span>{copy[`resume.${name}.title`]}</span>
            </Button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={panel} role="tabpanel" id="original-resume-panel" aria-labelledby={`resume-tab-${panel}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="original-resume-columns" drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.06} onDragEnd={(_, info) => {
            if (info.offset.x < -60) goTo(activeIndex + 1);
            if (info.offset.x > 60) goTo(activeIndex - 1);
          }}>
            <div>
              <p className="original-resume-heading">{subtitles.map(index => copy[`resume.${panel}.subtitle.${index}` as keyof typeof copy]).join(" ")}</p>
            </div>
            <div>
              {panel !== "skills" ? <ul className="original-timeline">{(panel === "experience" ? experience : education).map(entry => <li key={entry.name}><h4>{entry.name}</h4><span>{entry.detail}</span></li>)}</ul> : (
                <div className="original-skills">
                  {(["professional", "personal"] as const).map(group => <div key={group}>
                    <Button variant="ghost" className="original-skill-toggle" aria-expanded={skillGroup === group} aria-controls={`skills-${group}`} onClick={() => setSkillGroup(group)}>
                      <span className="original-skill-dot" /><span>{copy[`resume.skills.${group}`]}</span>{skillGroup === group ? <Minus /> : <Plus />}
                    </Button>
                    <AnimatePresence initial={false}>
                      {skillGroup === group && <motion.ul id={`skills-${group}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="original-skill-list">
                        {(group === "professional" ? ["frontend", "uxui", "backend", "multimedia", "methodologies"] : ["research", "communication", "creativity", "teamwork", "adaptability"]).map((key, index) => <li key={key}><p>{copy[`skills.${key}` as keyof typeof copy]}</p><progress value={(group === "professional" ? ORIGINAL_PROFESSIONAL_LEVELS : ORIGINAL_PERSONAL_LEVELS)[index] ?? 0} max={100} aria-label={copy[`skills.${key}` as keyof typeof copy]} /></li>)}
                      </motion.ul>}
                    </AnimatePresence>
                  </div>)}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="original-resume-navigation">
          <Button variant="ghost" size="icon" aria-label={t.experience.previous} onClick={() => goTo(activeIndex - 1)}><ArrowLeft /></Button>
          <div className="flex items-center gap-3">
            {panels.map((name, index) => <Button key={name} variant="ghost" size="icon" aria-label={copy[`resume.${name}.title`]} aria-selected={activeIndex === index} onClick={() => goTo(index)} className="original-resume-dot"><span /></Button>)}
          </div>
          <Button variant="ghost" size="icon" aria-label={t.experience.next} onClick={() => goTo(activeIndex + 1)}><ArrowRight /></Button>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { language, t } = useLanguage();
  const submitContact = useServerFn(sendContact);
  const submittingRef = useRef(false);
  const [sending, setSending] = useState(false);
  const [website, setWebsite] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submittingRef.current) return;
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
    const parsed = contactSchema.safeParse({ firstName, lastName, email, subject, message, language, website });
    if (!parsed.success) { setError(t.contact.invalidFields); return; }
    setError("");
    submittingRef.current = true;
    setSending(true);
    try {
      const result = await submitContact({ data: parsed.data });
      if (result.success) setPrepared(true);
      else setError(t.contact.sendError);
    } catch {
      setError(t.contact.sendError);
    } finally {
      submittingRef.current = false;
      setSending(false);
    }
  };

  const socialLinks = PROFILE.socials;

  return (
    <section id="contact" className="site-section scroll-mt-20 py-16 md:py-24">
      <div className="site-container site-inner">
        <SectionHeading title={t.contact.eyebrow} />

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
                  <Button variant="ghost"
                    type="button"
                    onClick={() => { setPrepared(false); setFirstName(""); setLastName(""); setEmail(""); setSubject(""); setMessage(""); setError(""); }}
                    className="rounded-full border border-border px-5 py-3 text-sm font-medium text-text-primary"
                  >
                    {t.contact.another}
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate aria-busy={sending}>
                <input type="text" name="website" aria-label="Website" tabIndex={-1} autoComplete="off" className="hidden" value={website} onChange={event => setWebsite(event.target.value)} />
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
                {error ? <p role="alert" className="text-sm font-medium text-text-primary">{error}</p> : null}
                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">

                  <Button variant="ghost"
                    type="submit"
                    disabled={sending}
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-text-primary px-6 py-3.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
                  >
                    {sending ? t.contact.sending : t.contact.send}
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>

        <footer className="mt-20 flex flex-col gap-4 border-t border-border pt-7 text-xs text-text-secondary sm:flex-row sm:items-center sm:justify-between">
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
