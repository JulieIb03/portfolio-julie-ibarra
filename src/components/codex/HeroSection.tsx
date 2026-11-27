import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageProvider";
import { BotanicalAccent } from "./CodexOrnaments";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const botanicalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        if (portraitRef.current) {
          gsap.to(portraitRef.current, {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        }
        if (botanicalRef.current) {
          gsap.to(botanicalRef.current, {
            rotate: 7,
            yPercent: -12,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });
        }
      });
    }, sectionRef);
    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="hero-ambient relative flex min-h-[100svh] items-center overflow-hidden border-b border-border bg-background pb-20 pt-28 md:pt-32"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

      <motion.div
        ref={portraitRef}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 right-[-10%] top-24 w-[92%] opacity-35 sm:right-0 sm:w-[70%] sm:opacity-50 lg:right-[2%] lg:top-28 lg:w-[47%] lg:opacity-100"
      >
        <div className="relative h-full">
          <div className="absolute left-[16%] top-[12%] aspect-square w-[68%] rounded-full border border-border bg-surface/60" />
          <div className="absolute right-[4%] top-[19%] size-40 rounded-full bg-burgundy/40 blur-3xl sm:size-64" />
          <BotanicalAccent
            className="absolute -left-2 top-[9%] z-20 h-[52%] text-text-secondary/45 sm:left-[3%]"
          />
          <img
            src={PROFILE.portraitUrl}
            alt={t.hero.portraitAlt}
            fetchPriority="high"
            className="portrait-mask absolute inset-x-0 -bottom-36 z-10 mx-auto h-[96%] w-full object-contain object-bottom drop-shadow-2xl sm:bottom-0"
          />
          <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-background via-background/65 to-transparent lg:hidden" />
        </div>
      </motion.div>

      <div ref={botanicalRef} className="pointer-events-none absolute -right-16 bottom-0 h-[42%]">
        <BotanicalAccent className="h-full rotate-180 text-burgundy/70" />
      </div>

      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[790px]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 flex items-center gap-3 site-label text-text-secondary"
          >
            <span className="size-1.5 rounded-full bg-text-secondary" />
            {t.hero.eyebrow}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-2 text-lg font-medium text-text-secondary sm:text-xl">{t.hero.intro}</p>
            <h1 className="text-[clamp(4.25rem,10vw,9.5rem)] font-bold leading-[0.82] tracking-[-0.075em] text-text-primary">
              Julie
              <br />
              Ibarra<span className="text-burgundy">.</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-text-primary sm:text-base"
          >
            <span>{t.hero.roleSpanish}</span>
            <span className="h-px w-6 bg-border" />
            <span className="text-text-secondary">{t.hero.roleEnglish}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="mt-7 max-w-[590px] text-lg leading-relaxed text-text-secondary sm:text-xl"
          >
            {t.hero.quote}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => goTo("works")}
              className="group inline-flex items-center gap-3 rounded-full bg-text-primary px-6 py-3.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t.hero.primaryCta}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={() => goTo("about")}
              className="rounded-full border border-border bg-background/40 px-6 py-3.5 text-sm font-medium text-text-primary backdrop-blur-sm transition-colors hover:border-text-secondary"
            >
              {t.hero.secondaryCta}
            </button>
          </motion.div>
        </div>
      </div>

      <motion.button
        type="button"
        onClick={() => goTo("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-5 z-30 hidden items-center gap-3 site-label text-text-secondary sm:left-8 lg:left-12 lg:flex"
      >
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex size-8 items-center justify-center rounded-full border border-border"
        >
          <ArrowDown className="size-3.5" />
        </motion.span>
        {t.hero.scroll}
      </motion.button>
    </section>
  );
}
