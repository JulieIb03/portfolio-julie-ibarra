import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroBg from "@/assets/hero-layer-bg.png";
import heroMid from "@/assets/hero-layer-mid.png";
import heroFg from "@/assets/hero-layer-fg.png";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { t } = useLanguage();
  const [isDesktop, setIsDesktop] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const portraitLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      {
        isDesktop: "(min-width: 1024px)",
        noReducedMotion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { isDesktop, noReducedMotion } = context.conditions ?? {};
        if (!isDesktop || !noReducedMotion || !sectionRef.current) return;

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });

        if (bgLayerRef.current) {
          timeline.to(bgLayerRef.current, { y: 42, scale: 1.04, ease: "none" }, 0);
        }
        if (portraitLayerRef.current) {
          timeline.to(portraitLayerRef.current, { y: -28, ease: "none" }, 0);
        }
        if (midLayerRef.current) {
          timeline.to(midLayerRef.current, { y: -48, ease: "none" }, 0);
        }
        if (fgLayerRef.current) {
          timeline.to(fgLayerRef.current, { y: -110, x: 14, rotate: -1.5, ease: "none" }, 0);
        }
      },
    );
    return () => media.revert();
  }, [isDesktop]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024 || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;

    if (bgLayerRef.current) {
      gsap.to(bgLayerRef.current, { x: nx * -10, duration: 0.9, ease: "power2.out", overwrite: "auto" });
    }
    if (portraitLayerRef.current) {
      gsap.to(portraitLayerRef.current, { x: nx * 8, duration: 0.85, ease: "power2.out", overwrite: "auto" });
    }
    if (midLayerRef.current) {
      gsap.to(midLayerRef.current, { x: nx * 14, duration: 0.8, ease: "power2.out", overwrite: "auto" });
    }
    if (fgLayerRef.current) {
      gsap.to(fgLayerRef.current, {
        x: nx * 28,
        rotate: nx * 2.4 + ny * -1.2,
        duration: 0.7,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const handlePointerLeave = () => {
    if (window.innerWidth < 1024) return;
    [bgLayerRef.current, portraitLayerRef.current, midLayerRef.current, fgLayerRef.current].forEach((layer) => {
      if (layer) {
        gsap.to(layer, { x: 0, rotate: 0, duration: 1, ease: "power3.out", overwrite: "auto" });
      }
    });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex items-center overflow-hidden border-b border-border bg-background px-5 pb-16 pt-28 lg:min-h-[min(88vh,820px)] lg:pb-20 lg:pt-32"
    >
      <div className="site-container site-inner grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 lg:col-span-6 lg:pr-4">
          {!isDesktop ? <div className="mx-auto mb-7 w-[144px] sm:w-[160px]">
            <img src={PROFILE.portraitUrl} alt={t.hero.portraitAlt} fetchPriority="high" className="portrait-mask h-auto w-full" />
          </div> : null}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="hero-name font-display font-bold text-text-primary"
          >
            <span className="block">Julie</span>
            <span className="block">Ibarra<span className="text-burgundy-text">.</span></span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-5 font-display text-sm font-medium text-text-primary sm:text-base"
          >
            Ingeniera en Multimedia <span className="mx-2 text-text-secondary">·</span> Multimedia Engineer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-7 max-w-lg font-sans text-xl leading-[1.55] text-text-secondary sm:text-2xl"
          >
            {t.hero.quoteLead}
            <span className="hero-highlight">{t.hero.quoteHighlight}</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button variant="ghost"
              type="button"
              onClick={() => scrollToSection("works")}
              className="group inline-flex h-auto items-center gap-3 rounded-md bg-text-primary px-6 py-3.5 font-display text-sm font-medium text-background transition-colors hover:bg-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Button>
            <Button variant="ghost"
              type="button"
              onClick={() => scrollToSection("about")}
              className="group inline-flex h-auto items-center gap-2 rounded-md border border-border bg-transparent px-6 py-3.5 font-display text-sm font-medium text-text-primary transition-colors hover:border-text-secondary"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Button>
          </motion.div>
        </div>

        {isDesktop ? <div className="relative lg:col-span-6">
          <motion.div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-square w-full max-w-[580px] select-none"
            aria-label="Interactive botanical and technology illustration with Julie Ibarra’s portrait"
          >
            <div ref={bgLayerRef} className="pointer-events-none absolute inset-0 will-change-transform">
              <img src={heroBg} alt="" aria-hidden="true" className="h-full w-full object-contain opacity-85" />
            </div>

            <div
              ref={portraitLayerRef}
              className="pointer-events-none absolute left-[28%] top-[10%] z-20 w-[44%] will-change-transform"
            >
              <img
                src={PROFILE.portraitUrl}
                alt={t.hero.portraitAlt}
                fetchPriority="high"
                className="portrait-mask h-auto w-full"
              />
            </div>

            <div
              ref={midLayerRef}
              className="pointer-events-none absolute inset-4 z-10 flex items-center justify-center will-change-transform sm:inset-6"
            >
              <img
                src={heroMid}
                alt="Botanical and technology illustration with burgundy orchids, books, a dragon banner, a helmet, a coding window and design tools"
                fetchPriority="high"
                className="h-full w-full object-contain"
              />
            </div>

            <div ref={fgLayerRef} className="pointer-events-none absolute -inset-3 z-30 will-change-transform sm:-inset-5">
              <img src={heroFg} alt="" aria-hidden="true" className="h-full w-full object-contain" />
            </div>
          </motion.div>
        </div> : null}
      </div>
      <Button variant="ghost" size="icon" onClick={() => scrollToSection("about")} aria-label={t.hero.scroll} className="absolute bottom-5 left-1/2 -translate-x-1/2 text-text-secondary hover:bg-transparent hover:text-text-primary"><ArrowDown className="transition-transform group-hover:translate-y-1" /></Button>
    </section>
  );
}
