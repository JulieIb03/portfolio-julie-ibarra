import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { EDUCATION, EXPERIENCE, PROFILE } from "@/data/profile";
import { FourPointStar, SectionHeading } from "./CodexOrnaments";

interface ContactFormState {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "",
  message: "",
};

export function ChronicleAndContactSection() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [error, setError] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const first = form.firstName.trim();
    const last = form.lastName.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!first || !last || !email || !subject || !message) {
      setError("Please complete every field before sending your note.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <>
      {/* 05 — EXPERIENCE & EDUCATION */}
      <section id="chronicle" className="scroll-mt-16 border-t codex-hairline bg-ivory/65 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            chapter="05"
            label="Experience &amp; Education"
            title="Chronicle of Practice &amp; Formation"
            subtitle="Roles spanning product design, project management, frontend engineering, multimedia production and interactive development."
          />

          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-2.5 codex-label text-burgundy">
                <FourPointStar className="size-2.5" />
                <span>Professional Experience</span>
              </div>
              <ol className="divide-y divide-border border-y codex-hairline">
                {EXPERIENCE.map((item) => (
                  <li
                    key={`${item.organization}-${item.period}`}
                    className="group py-6 transition-colors hover:bg-parchment/50 sm:px-3"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-display text-2xl font-medium text-ink sm:text-3xl">
                        {item.organization}
                      </h3>
                      <span className="codex-label text-ink-muted">{item.period}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-3">
                      <span className="text-sm font-medium text-burgundy">{item.role}</span>
                      {item.isCurrent ? (
                        <span className="border border-burgundy/40 bg-parchment px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-burgundy">
                          Current
                        </span>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5">
              <div className="mb-6 flex items-center gap-2.5 codex-label text-burgundy">
                <FourPointStar className="size-2.5" />
                <span>Education &amp; Certifications</span>
              </div>
              <ol className="divide-y divide-border border-y codex-hairline">
                {EDUCATION.map((item) => (
                  <li key={`${item.institution}-${item.credential}`} className="py-6 sm:px-2">
                    <span className="codex-label text-ink-muted">{item.period}</span>
                    <h3 className="mt-1 font-display text-2xl font-medium text-ink">
                      {item.credential}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">{item.institution}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 06 — CONTACT */}
      <section id="contact" className="scroll-mt-16 border-t codex-hairline bg-parchment py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            chapter="06"
            label="Contact"
            title="Connect to Explore Your Next Project"
            subtitle="Available for multidisciplinary collaborations, product design, creative development, interactive experiences and technical project coordination."
          />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-display text-3xl italic leading-snug text-ink sm:text-4xl">
                  &ldquo;Connect with me to explore how I can add value to your next project.&rdquo;
                </p>
                <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                  Whether you are hiring for a multidisciplinary team or shaping an editorial,
                  interactive or AI-powered digital product, let&rsquo;s begin a conversation.
                </p>
              </div>

              <div className="mt-10 border-t codex-hairline pt-6">
                <span className="codex-label text-burgundy">Profiles &amp; Channels</span>
                <div className="mt-4 flex flex-col divide-y divide-border border-y codex-hairline">
                  {PROFILE.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-3.5 text-base font-medium text-ink transition-colors hover:text-burgundy"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="size-4 text-ink-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-burgundy" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="border codex-hairline bg-ivory p-6 codex-shadow-folio sm:p-8 lg:col-span-7">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-[340px] flex-col items-center justify-center text-center"
                >
                  <CheckCircle2 className="size-10 text-burgundy" />
                  <h3 className="mt-4 font-display text-3xl font-medium text-ink">
                    Your message has been prepared
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                    Thank you for getting in touch and trusting me. Note: email delivery is not yet
                    connected to a mail server—connect a form endpoint or reach out directly via
                    LinkedIn.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 border codex-hairline bg-parchment px-5 py-2.5 codex-label text-ink transition-colors hover:border-burgundy hover:text-burgundy"
                  >
                    Write another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-first" className="block codex-label text-ink-muted">
                        First Name
                      </label>
                      <input
                        id="contact-first"
                        type="text"
                        required
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        placeholder="Ada"
                        className="mt-2 w-full border codex-hairline bg-parchment/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-burgundy focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-last" className="block codex-label text-ink-muted">
                        Last Name
                      </label>
                      <input
                        id="contact-last"
                        type="text"
                        required
                        value={form.lastName}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        placeholder="Lovelace"
                        className="mt-2 w-full border codex-hairline bg-parchment/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-burgundy focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className="block codex-label text-ink-muted">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@studio.com"
                        className="mt-2 w-full border codex-hairline bg-parchment/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-burgundy focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="block codex-label text-ink-muted">
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="Product Design / Creative Dev"
                        className="mt-2 w-full border codex-hairline bg-parchment/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-burgundy focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block codex-label text-ink-muted">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your project, timeline, or collaboration idea..."
                      className="mt-2 w-full border codex-hairline bg-parchment/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-burgundy focus:outline-none"
                    />
                  </div>

                  {error ? (
                    <p role="alert" className="text-sm font-medium text-burgundy">
                      {error}
                    </p>
                  ) : null}

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 border border-burgundy bg-burgundy px-7 py-3 text-sm font-medium tracking-wide text-primary-foreground transition-colors hover:bg-burgundy-deep"
                    >
                      <span>Send Message</span>
                      <Send className="size-4" />
                    </button>
                    <span className="font-mono text-[11px] text-ink-muted">
                      Interactive preview form · Direct links on the left
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t codex-hairline bg-ivory py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
          <div className="flex items-center gap-2.5">
            <FourPointStar className="size-3 text-burgundy" />
            <span className="font-display text-lg font-medium text-ink">Julie Ibarra</span>
            <span className="codex-label text-ink-muted">· Digital Codex</span>
          </div>
          <p className="codex-label text-ink-muted">
            Multimedia Engineer · Creative Technologist
          </p>
        </div>
      </footer>
    </>
  );
}