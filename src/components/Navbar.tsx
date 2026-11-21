"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASING } from "@/lib/motion";

const navItems = [
  { label: "Home", href: "#home", num: "01" },
  { label: "About", href: "#about", num: "02" },
  { label: "Journey", href: "#education", num: "03" },
  { label: "Certificates", href: "#certificates", num: "04" },
  { label: "Skills", href: "#skills", num: "05" },
  { label: "Projects", href: "#projects", num: "06" },
  { label: "Contact", href: "#contact", num: "07" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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

      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      {/* 2px Orange Scroll-Progress Line at Top */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-orange origin-left pointer-events-none"
        style={{ scaleX }}
      />

      {/* Floating Centered Pill Navbar */}
      <header className="fixed top-4 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
        <div
          className={`pointer-events-auto flex items-center justify-between rounded-full border transition-all duration-300 ${
            isScrolled
              ? "border-[rgba(245,242,235,0.12)] bg-[#191C20]/80 py-2 px-4 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md"
              : "border-[rgba(245,242,235,0.08)] bg-[#191C20]/65 py-2.5 px-5 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur-sm"
          }`}
        >
          {/* Left: Monogram */}
          <a
            href="#home"
            className="flex items-center gap-0.5 font-headline text-lg font-bold tracking-tight text-ivory transition-opacity hover:opacity-90 pr-3 sm:pr-4"
            aria-label="Alvin Satria Ghaza - Home"
          >
            <span>A</span>
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
          </a>

          {/* Center: Desktop Nav Links with Sliding Indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => {
              const sectionId = item.href.substring(1);
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative px-3 py-1.5 font-body text-xs font-medium transition-colors duration-200 ${
                    isActive ? "text-charcoal font-semibold" : "text-ivory-muted hover:text-ivory"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-orange z-0"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Primary "Let's talk" CTA & Mobile Hamburger */}
          <div className="flex items-center gap-2 pl-3 sm:pl-4">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-orange px-4 py-1.5 font-body text-xs font-semibold text-charcoal hover:opacity-95 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-sm"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile Hamburger Button */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory transition hover:border-orange hover:text-orange md:hidden"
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
            className="fixed inset-0 z-50 flex flex-col justify-between bg-charcoal/98 p-6 text-ivory backdrop-blur-xl md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            {/* Top Bar inside overlay */}
            <div className="flex items-center justify-between">
              <a
                href="#home"
                onClick={closeMobileMenu}
                className="flex items-center gap-0.5 font-headline text-xl font-bold tracking-tight text-ivory"
              >
                <span>A</span>
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
              </a>

              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory hover:border-orange hover:text-orange"
              >
                <span className="sr-only">Close</span>
                <div className="relative w-5 h-5 flex items-center justify-center">
                  <span className="absolute h-0.5 w-5 bg-current rotate-45" />
                  <span className="absolute h-0.5 w-5 bg-current -rotate-45" />
                </div>
              </button>
            </div>

            {/* Nav links with numbers */}
            <nav className="flex flex-col gap-4 py-8">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <motion.a
                    key={item.label}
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
                      isActive ? "text-orange" : "text-ivory hover:text-orange"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-ivory-muted tracking-widest">
                      {item.num}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            {/* Bottom Contact CTA in Mobile Menu */}
            <div className="flex flex-col gap-3 pt-4">
              <a
                href="#contact"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 rounded-xl bg-orange px-6 py-3.5 font-body text-base font-semibold text-charcoal hover:opacity-95"
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-center font-mono text-[11px] text-ivory-muted">
                Padang, Indonesia • D3 Teknik Komputer PNP
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
