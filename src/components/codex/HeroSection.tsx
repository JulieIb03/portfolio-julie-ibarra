import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import heroBg from "@/assets/hero-layer-bg.png";
import heroMid from "@/assets/hero-layer-mid.png";
import heroFg from "@/assets/hero-layer-fg.png";
import { PROFILE } from "@/data/profile";
import { FourPointStar } from "./CodexOrnaments";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        noReducedMotion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { isDesktop, noReducedMotion } = context.conditions ?? {};
        if (!isDesktop || !noReducedMotion || !sectionRef.current) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });

        if (bgLayerRef.current) {
          tl.to(bgLayerRef.current, { y: 42, scale: 1.04, ease: "none" }, 0);
        }
        if (midLayerRef.current) {
          tl.to(midLayerRef.current, { y: -48, ease: "none" }, 0);
        }
        if (fgLayerRef.current) {
          tl.to(fgLayerRef.current, { y: -110, x: 14, rotate: -1.5, ease: "none" }, 0);
        }
      },
    );

    return () => mm.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024 || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (bgLayerRef.current) {
      gsap.to(bgLayerRef.current, { x: nx * -10, duration: 0.9, ease: "power2.out", overwrite: "auto" });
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
    [bgLayerRef.current, midLayerRef.current, fgLayerRef.current].forEach((layer) => {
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
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex items-center overflow-hidden codex-paper-texture pt-24 pb-16 lg:min-h-[min(88vh,820px)] lg:pt-28 lg:pb-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 lg:col-span-6 lg:pr-4">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex items-center gap-3 codex-label text-burgundy"
          >
            <FourPointStar className="size-3 shrink-0" />
            <span>{PROFILE.roleLine}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-6xl font-medium leading-[0.94] tracking-tight text-ink sm:text-7xl xl:text-[5.75rem]"
          >
            Julie
            <span className="block italic text-burgundy">Ibarra</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 border-l-2 border-burgundy/65 pl-5 font-display text-2xl italic leading-snug text-ink sm:text-3xl"
          >
            &ldquo;{PROFILE.tagline}&rdquo;
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {PROFILE.heroLead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToSection("collection")}
              data-cursor="OPEN"
              className="group inline-flex items-center gap-3 border border-burgundy bg-burgundy px-7 py-3.5 text-sm font-medium tracking-wide text-primary-foreground transition-all duration-300 hover:bg-burgundy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2 focus-visible:ring-offset-parchment"
            >
              <span>Explore the collection</span>
              <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("works")}
              className="group inline-flex items-center gap-2 border codex-hairline bg-ivory/70 px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:border-burgundy hover:text-burgundy"
            >
              <span>Selected works</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-12 grid max-w-md grid-cols-3 border-t codex-hairline pt-5"
          >
            <div>
              <span className="block codex-label text-ink-muted">Disciplines</span>
              <span className="mt-1 block font-display text-2xl font-medium text-ink">VI</span>
            </div>
            <div>
              <span className="block codex-label text-ink-muted">Archive</span>
              <span className="mt-1 block font-display text-2xl font-medium text-ink">22 Works</span>
            </div>
            <div>
              <span className="block codex-label text-ink-muted">Edition</span>
              <span className="mt-1 block font-display text-2xl font-medium text-ink">Codex</span>
            </div>
          </motion.div>
        </div>

        <div className="relative lg:col-span-6">
          <motion.div
            ref={stageRef}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-square w-full max-w-[580px] select-none"
          >
            <div
              ref={bgLayerRef}
              className="pointer-events-none absolute inset-0 will-change-transform"
            >
              <img
                src={heroBg}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-contain opacity-85"
              />
            </div>

            <div
              ref={midLayerRef}
              className="pointer-events-none absolute inset-4 flex items-center justify-center will-change-transform sm:inset-6"
            >
              <img
                src={heroMid}
                alt="Editorial botanical and medieval codex illustration combining burgundy orchids, heraldic dragon banner, medieval helmet, open manuscript, code window and design tools"
                className="h-full w-full object-contain"
              />
            </div>

            <div
              ref={fgLayerRef}
              className="pointer-events-none absolute -inset-3 will-change-transform sm:-inset-5"
            >
              <img
                src={heroFg}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="pointer-events-none absolute right-2 bottom-2 hidden border codex-hairline bg-ivory/90 px-3 py-1.5 backdrop-blur-xs sm:block">
              <span className="codex-label text-ink-muted">Plate 00 · Flora &amp; Code</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}