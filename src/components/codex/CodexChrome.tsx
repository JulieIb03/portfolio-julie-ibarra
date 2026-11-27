import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { FourPointStar } from "./CodexOrnaments";

export const CODEX_CHAPTERS = [
  { id: "hero", num: "00", label: "Index" },
  { id: "collection", num: "01", label: "Collection" },
  { id: "works", num: "02", label: "Works" },
  { id: "about", num: "03", label: "Creator" },
  { id: "process", num: "04", label: "Process" },
  { id: "chronicle", num: "05", label: "Chronicle" },
  { id: "contact", num: "06", label: "Contact" },
] as const;

export function CodexNavbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const sections = CODEX_CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  const handleJump = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b codex-hairline bg-parchment/92 backdrop-blur-md"
          : "bg-parchment/70 backdrop-blur-xs"
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-burgundy"
        aria-hidden="true"
      />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
          aria-label="Julie Ibarra — Return to top"
        >
          <FourPointStar className="size-3.5 text-burgundy transition-transform duration-500 group-hover:rotate-90" />
          <span className="font-display text-xl font-semibold tracking-wide">Julie Ibarra</span>
          <span className="hidden codex-label text-ink-muted sm:inline">/ Codex</span>
        </Link>

        <nav aria-label="Chapter navigation" className="hidden items-center gap-1 lg:flex">
          {CODEX_CHAPTERS.map((chapter) => {
            const isActive = isHome && activeId === chapter.id;
            return isHome ? (
              <button
                key={chapter.id}
                type="button"
                onClick={() => handleJump(chapter.id)}
                className={`group relative px-3 py-1.5 codex-label transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy ${
                  isActive ? "text-burgundy" : "text-ink-muted hover:text-ink"
                }`}
              >
                <span className="mr-1.5 opacity-60">{chapter.num}</span>
                <span>{chapter.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId="codex-active-chapter"
                    className="absolute inset-x-3 bottom-0 h-px bg-burgundy"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                ) : null}
              </button>
            ) : (
              <Link
                key={chapter.id}
                to="/"
                hash={chapter.id}
                className="px-3 py-1.5 codex-label text-ink-muted transition-colors hover:text-burgundy"
              >
                <span className="mr-1.5 opacity-60">{chapter.num}</span>
                <span>{chapter.label}</span>
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close chapter menu" : "Open chapter menu"}
          className="inline-flex items-center gap-2 border codex-hairline bg-ivory/80 px-3 py-1.5 codex-label text-ink transition-colors hover:border-burgundy hover:text-burgundy lg:hidden"
        >
          {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          <span>Index</span>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            aria-label="Mobile chapter navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t codex-hairline bg-ivory lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-5 py-5 sm:grid-cols-3">
              {CODEX_CHAPTERS.map((chapter) =>
                isHome ? (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleJump(chapter.id)}
                    className={`flex items-center gap-2 border px-3 py-2.5 text-left codex-label transition-colors ${
                      activeId === chapter.id
                        ? "border-burgundy bg-burgundy text-primary-foreground"
                        : "codex-hairline bg-parchment/60 text-ink hover:border-burgundy"
                    }`}
                  >
                    <span className="opacity-70">{chapter.num}</span>
                    <span>{chapter.label}</span>
                  </button>
                ) : (
                  <Link
                    key={chapter.id}
                    to="/"
                    hash={chapter.id}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 border codex-hairline bg-parchment/60 px-3 py-2.5 codex-label text-ink hover:border-burgundy"
                  >
                    <span className="opacity-70">{chapter.num}</span>
                    <span>{chapter.label}</span>
                  </Link>
                ),
              )}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export function CodexCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [label, setLabel] = useState<string>("");
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const clickable = target?.closest("a, button, input, textarea, [role='button']");
      setInteractive(Boolean(clickable || cursorEl));
      setLabel(cursorEl?.dataset["cursor"] ?? "");
    };
    const onLeave = () => setVisible(false);
    const onPointerDown = () => {
      setLabel("");
      setInteractive(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden items-center justify-center rounded-full border border-burgundy/65 lg:flex"
      animate={{
        x: pos.x - (label ? 32 : interactive ? 18 : 10),
        y: pos.y - (label ? 32 : interactive ? 18 : 10),
        width: label ? 64 : interactive ? 36 : 20,
        height: label ? 64 : interactive ? 36 : 20,
        backgroundColor: label ? "rgba(104, 29, 32, 0.9)" : "rgba(104, 29, 32, 0.06)",
      }}
      transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.35 }}
    >
      {label ? (
        <span className="codex-label text-[9px] text-ivory">{label}</span>
      ) : null}
    </motion.div>
  );
}