import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Globe, Menu, Sun, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useTheme } from "@/i18n/ThemeProvider";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu";

const NAV_ITEMS = [
  { id: "about", key: "about" },
  { id: "works", key: "work" },
  { id: "experience", key: "experience" },
  { id: "contact", key: "contact" },
] as const;

export function CodexNavbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (element): element is HTMLElement => element !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.05, 0.25, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  const jumpTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const languageSelect = (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" aria-label={t.nav.language} className="language-trigger h-9 gap-2 rounded-md border border-border bg-navbar px-3 font-display text-xs text-text-primary hover:bg-surface">
          <Globe className="size-3.5" aria-hidden="true" />
          <span className="text-burgundy-text">{language.toUpperCase()}</span>
          <ChevronDown className="language-chevron size-3" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="z-[80] min-w-32 rounded-md border-border bg-navbar p-1.5 font-display">
        <DropdownMenuRadioGroup value={language} onValueChange={value => { if (value === "en" || value === "es") setLanguage(value); }}>
          <DropdownMenuRadioItem value="en" className="language-option cursor-pointer py-2.5 focus:bg-surface">English</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="es" className="language-option cursor-pointer py-2.5 focus:bg-surface">Español</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const themeLabel = language === "es" ? "Modo claro" : "Light mode";
  const themeSwitch = (
    <label className="flex shrink-0 items-center gap-1.5 text-text-secondary" title={themeLabel}>
      <Sun className="size-3.5" aria-hidden="true" />
      <Switch
        aria-label={themeLabel}
        checked={theme === "light"}
        onCheckedChange={(checked) => setTheme(checked ? "light" : "dark")}
        className="data-[state=checked]:bg-burgundy"
      />
    </label>
  );

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-border bg-navbar"
    >
      <div className="px-5">
        <div className="site-container site-inner flex h-[76px] items-center justify-between max-[380px]:px-0">
        <Link
          to="/"
          className="font-display text-sm font-bold tracking-[-0.02em] text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={t.nav.home}
        >
          Julie Ibarra<span className="ml-2 hidden font-normal text-text-secondary sm:inline">®</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-3 lg:gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isHome && activeId === item.id;
            return isHome ? (
              <Button variant="ghost"
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className={`relative py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {t.nav[item.key]}
                {active ? (
                  <motion.span
                    layoutId="active-navigation-item"
                    className="absolute inset-x-0 bottom-0 h-px bg-text-primary"
                  />
                ) : null}
              </Button>
            ) : (
              <Link
                key={item.id}
                to="/"
                hash={item.id}
                className="py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
              >
                {t.nav[item.key]}
              </Link>
            );
          })}
          {languageSelect}
          {themeSwitch}
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          {themeSwitch}
          {languageSelect}
          <Button variant="ghost"
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface text-text-primary"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-navbar md:hidden"
          >
            <div className="px-5">
              <div className="site-container site-inner flex flex-col py-5">
              {NAV_ITEMS.map((item) =>
                isHome ? (
                  <Button variant="ghost"
                    key={item.id}
                    type="button"
                    onClick={() => jumpTo(item.id)}
                    className="flex items-center justify-between border-b border-border py-4 text-left text-lg font-medium text-text-primary last:border-0"
                  >
                    <span>{t.nav[item.key]}</span>
                  </Button>
                ) : (
                  <Link
                    key={item.id}
                    to="/"
                    hash={item.id}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border-b border-border py-4 text-lg font-medium text-text-primary last:border-0"
                  >
                    <span>{t.nav[item.key]}</span>
                  </Link>
                ),
              )}
              </div>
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
  const [position, setPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return;
    setEnabled(true);

    const onMove = (event: MouseEvent) => {
      setVisible(true);
      setPosition({ x: event.clientX, y: event.clientY });
      const target = event.target as HTMLElement | null;
      setInteractive(Boolean(target?.closest("a, button, input, textarea, select, [role='button']")));
    };
    const onLeave = () => setVisible(false);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden rounded-full border border-text-primary/50 lg:block"
      animate={{
        x: position.x - (interactive ? 18 : 8),
        y: position.y - (interactive ? 18 : 8),
        width: interactive ? 36 : 16,
        height: interactive ? 36 : 16,
      }}
      transition={{ type: "spring", stiffness: 500, damping: 38, mass: 0.25 }}
    />
  );
}
