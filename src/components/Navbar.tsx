"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, AnimatePresence, useMotionValue, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASING } from "@/lib/motion";
import { useLanguage } from "@/i18n/LanguageProvider";
import { languageNames, supportedLanguages } from "@/i18n/translations";
import SystemStatus from "./SystemStatus";

const navItems = [
  { key: "about", href: "#about" },
  { key: "journey", href: "#journey" },
  { key: "log", href: "#log" },
  { key: "target", href: "#target" },
  { key: "contact", href: "#contact" },
] as const;

const SECTION_IDS: string[] = ["home", ...navItems.map((item) => item.href.substring(1))];

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navTargetRef = useRef<string | null>(null);
  const reducedMotion = useReducedMotion();

  // Top scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  // Track scroll position for size & active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);

      // A requested anchor stays active until its smooth scroll settles.
      if (navTargetRef.current) return;

      // The last section can never reach the activation line when the page
      // ends, so treat the bottom of the document as that section.
      const doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 8) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }

      const activationLine = 160;
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= activationLine) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keep the active pill in sync with the requested hash and programmatic scrolls.
  useEffect(() => {
    let unlockTimer: number | undefined;

    const syncFromHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (SECTION_IDS.includes(id)) {
        setActiveSection(id);
      } else if (!id) {
        setActiveSection("home");
      }
    };

    const handleNavigate = (event: Event) => {
      const id = (event as CustomEvent<{ id?: string }>).detail?.id;
      if (!id || !SECTION_IDS.includes(id)) return;
      setActiveSection(id);
      navTargetRef.current = id;
      window.clearTimeout(unlockTimer);
      unlockTimer = window.setTimeout(() => {
        navTargetRef.current = null;
      }, 1400);
    };

    const handleSettled = () => {
      window.clearTimeout(unlockTimer);
      navTargetRef.current = null;
    };

    syncFromHash();
    window.addEventListener("portfolio:anchor-navigate", handleNavigate);
    window.addEventListener("portfolio:anchor-settled", handleSettled);
    return () => {
      window.clearTimeout(unlockTimer);
      window.removeEventListener("portfolio:anchor-navigate", handleNavigate);
      window.removeEventListener("portfolio:anchor-settled", handleSettled);
    };
  }, []);

  // Sync URL with active section (using replaceState to avoid adding history entry)
  useEffect(() => {
    const updateURL = () => {
      history.replaceState(null, "", `#${activeSection}`);
    };
    updateURL();
    const timer = setTimeout(updateURL, 100);
    return () => clearTimeout(timer);
  }, [activeSection]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Handle escape key for mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <>
      {/* 2px Cobalt Scroll-Progress Line at Top */}
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-start bg-[#E5484D] pointer-events-none"
        style={{ scaleX }}
      />

      {/* Floating Centered Pill Navbar */}
      <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4 pointer-events-none">
        <div
          data-navbar
          className={`
pointer-events-auto flex items-center justify-between rounded-full border transition-all duration-300 ${isScrolled
? "border-border-dark bg-surface/80 py-2 px-4 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md"
: "border-border-dark bg-surface/65 py-2.5 px-5 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur-sm"}
`}
        >
          {/* Left: Monogram */}
          <a
            href="#home"
            className="flex items-center gap-0.5 pe-3 font-headline text-lg font-bold tracking-tight text-ivory transition-opacity hover:opacity-90 sm:pe-4"
            aria-label={t.common.homeLink}
          >
<Image
              src="/icon.png"
              alt="ASG logo"
              width={24}
              height={24}
              className="h-6 w-6 object-contain"
            />
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#E5484D] mr-1 animate-pulse"
            />
            {/* LED dot indicator for Home section */}
            <span
              className="h-0.5 w-0.5 rounded-full bg-[#E5484D] absolute -mr-1.5 opacity-0 transition-opacity duration-300"
              style={{ opacity: activeSection === "home" ? 1 : 0 }}
            />
          </a>

          {/* Center: Desktop Nav Links with Sliding Indicator */}
          <nav
            aria-label={t.nav.primary}
            className="hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => {
              const sectionId = item.href.substring(1);
              const isActive = activeSection === sectionId;
              const label = t.nav[item.key];

              return <MagneticNavLink key={item.key} href={item.href} label={label} isActive={isActive} reducedMotion={reducedMotion === true} />;
            })}
          </nav>

          {/* Right: Primary "Let's talk" CTA & Mobile Hamburger */}
          <div className="flex items-center gap-2 ps-3 sm:ps-4">
            <div className="hidden xl:block"><SystemStatus /></div>
            <div className="flex items-center rounded-full border border-border-dark bg-surface px-1" role="group" aria-label={t.common.languageSelector}>
              {supportedLanguages.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLanguage(code)}
                  aria-pressed={language === code}
                  aria-label={languageNames[code]}
                  title={languageNames[code]}
                  className={`rounded-full px-2 py-1 font-mono text-[10px] transition-colors ${language === code ? "bg-[#E5484D] text-[#101216]" : "text-ivory-muted hover:text-ivory"}`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? t.common.closeMenu : t.common.openMenu}
              aria-expanded={mobileMenuOpen}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory transition hover:border-[#E5484D] hover:text-[#E5484D] lg:hidden focus-visible:outline-[#E5484D]"
            >
              <div className="flex flex-col items-center justify-center gap-1 w-4 h-4">
                <span
                  className={`block h-0.5 w-4 bg-current transition-transform duration-300 ${
                    mobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-4 bg-current transition-opacity duration-200 ${
                    mobileMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-0.5 w-4 bg-current transition-transform duration-300 ${
                    mobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Overlay Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASING }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-charcoal/98 p-6 text-ivory backdrop-blur-xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.primary}
          >
            {/* Top Bar inside overlay */}
            <div className="flex items-center justify-between">
              <a
                href="#home"
                onClick={closeMobileMenu}
                className="flex items-center gap-0.5 font-headline text-xl font-bold tracking-tight text-ivory"
              >
                <Image
                  src="/icon.png"
                  alt="ASG logo"
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                />
                <span className="h-1.5 w-1.5 rounded-full bg-[#E5484D] animate-pulse" />
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  aria-label={t.common.closeMenu}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory hover:border-[#E5484D] hover:text-[#E5484D] focus-visible:outline-[#E5484D]"
                >
                  <span className="sr-only">{t.common.close}</span>
                  <div className="relative w-5 h-5 flex items-center justify-center">
                    <span className="absolute h-0.5 w-5 bg-current rotate-45" />
                    <span className="absolute h-0.5 w-5 bg-current -rotate-45" />
                  </div>
                </button>
              </div>
            </div>

            {/* Section navigation */}
            <nav className="flex flex-col gap-4 py-8">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <motion.a
                    key={item.key}
                    href={item.href}
                    onClick={closeMobileMenu}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.05 * index,
                      ease: EASING,
                    }}
                    className={`flex items-baseline justify-between border-b border-border-dark pb-3 text-2xl font-bold font-headline transition-colors ${
                      isActive ? "text-[#E5484D]" : "text-ivory hover:text-[#E5484D]"
                    }`}
                  >
                    <span>{t.nav[item.key]}</span>
                  </motion.a>
                );
              })}
            </nav>

            {/* Bottom Contact CTA in Mobile Menu */}
            <div className="flex flex-col gap-3 pt-4">
              <a
                href="#contact"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#E5484D] px-6 py-3.5 font-body text-base font-semibold text-charcoal hover:opacity-95"
              >
                <span>{t.nav.contact}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="flex justify-center gap-2">
                {supportedLanguages.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLanguage(code)}
                    aria-label={languageNames[code]}
                    aria-pressed={language === code}
                    className={`rounded-full border px-3 py-2 font-mono text-xs ${language === code ? "border-[#E5484D] bg-[#E5484D] text-[#101216]" : "border-border-dark text-ivory-muted"}`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
              <p className="text-center font-mono text-[11px] text-ivory-muted">
                {t.about.locationName} • {t.about.programName}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MagneticNavLink({
  href,
  label,
  isActive,
  reducedMotion,
}: {
  href: string;
  label: string;
  isActive: boolean;
  reducedMotion: boolean;
}) {
  const x = useSpring(useMotionValue(0), { stiffness: 350, damping: 24, mass: 0.3 });
  const y = useSpring(useMotionValue(0), { stiffness: 350, damping: 24, mass: 0.3 });
  const [hovered, setHovered] = useState(false);

  const moveTowardPointer = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (bounds.left + bounds.width / 2)) * 0.16);
    y.set((event.clientY - (bounds.top + bounds.height / 2)) * 0.16);
  };

  const reset = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      style={{ x, y }}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && !reducedMotion) setHovered(true);
      }}
      onPointerMove={moveTowardPointer}
      onPointerLeave={reset}
      className={`group relative rounded-full px-3 py-1.5 font-body text-xs font-medium transition-colors duration-200 focus-visible:outline-[#E5484D] ${
        isActive ? "font-semibold text-[#101216]" : "text-ivory-muted hover:text-ivory"
      }`}
    >
      {isActive && (
        <motion.span
          layoutId="activeNavPill"
          transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 30 }}
          className="pointer-events-none absolute inset-0 z-0 rounded-full bg-[#E5484D]"
        />
      )}
      {hovered && !isActive && (
        <motion.span
          layoutId="hoverNavPill"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="pointer-events-none absolute inset-0 z-0 rounded-full bg-white/[0.08]"
        />
      )}
      <span className="relative z-10">{label}</span>
    </motion.a>
  );
}
