"use client";

import { useState, useEffect } from "react";
import { Menu, X, FileText } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#education" },
  { label: "Certificates", href: "#certificates" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Scroll Spy
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 200;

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

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-[#2E333B] bg-[#191C20]/95 backdrop-blur shadow-sm"
          : "border-b border-[#2E333B]/80 bg-[#191C20]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        {/* Logo */}
        <a
          href="#home"
          className="font-headline text-2xl font-bold tracking-tight text-[#F7F8FA] transition-opacity hover:opacity-90"
        >
          <span>A</span>
          <span className="text-[#4F8CFF]">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {navItems.map((item) => {
            const sectionId = item.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`font-body text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-[#4F8CFF] font-semibold"
                    : "text-[#9CA3AF] hover:text-[#F7F8FA]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* CTA & Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href={portfolioData.personalInfo.cvPath}
            download
            className="hidden items-center gap-1.5 rounded border border-[#2E333B] bg-[#21252B] px-3.5 py-1.5 font-mono text-xs text-[#F7F8FA] transition hover:border-[#4F8CFF] hover:text-[#4F8CFF] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-[#4F8CFF]" />
            <span>CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#2E333B] bg-[#21252B] text-[#F7F8FA] transition hover:border-[#4F8CFF] hover:text-[#4F8CFF] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-[#2E333B] bg-[#191C20] px-6 py-4 shadow-lg md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {navItems.map((item) => {
              const sectionId = item.href.substring(1);
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#21252B] text-[#4F8CFF]"
                      : "text-[#9CA3AF] hover:bg-[#21252B]/60 hover:text-[#F7F8FA]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="mt-2 border-t border-[#2E333B] pt-3">
              <a
                href={portfolioData.personalInfo.cvPath}
                download
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded bg-[#4F8CFF] px-4 py-2.5 font-body text-sm font-medium text-[#191C20] hover:opacity-90"
              >
                <FileText className="h-4 w-4" />
                <span>Download CV</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
