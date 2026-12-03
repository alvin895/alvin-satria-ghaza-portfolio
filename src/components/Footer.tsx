"use client";

import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.journey, href: "#journey" },
    { label: t.nav.log, href: "#log" },
    { label: t.nav.target, href: "#target" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="relative z-20 border-t border-border-dark bg-charcoal pt-16 pb-12 text-ivory-muted overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 flex flex-col gap-12">
        {/* Top: Nav Links + Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-border-dark">
          {/* Logo Monogram */}
          <a
            href="#home"
            aria-label={t.common.homeLink}
            className="flex items-center gap-1 font-headline text-xl font-bold tracking-tight text-ivory hover:text-orange transition-colors"
          >
            <span>A</span>
            <span className="h-2 w-2 rounded-full bg-orange" />
          </a>

          {/* Quick Anchor Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-xs">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-orange transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Back to Top Button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t.common.backToTop}
            className="group flex items-center gap-2 rounded-full border border-border-dark bg-surface px-4 py-2 font-mono text-xs text-ivory hover:border-orange hover:text-orange transition-all hover:-translate-y-0.5"
          >
            <span>{t.footer.top}</span>
            <ArrowUp className="h-3.5 w-3.5 text-orange group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Center: Large Low-Opacity Outlined Wordmark */}
        <div
          aria-hidden="true"
          data-text="ALVIN SATRIA GHAZA"
          className="led-wordmark relative select-none text-center font-headline font-black tracking-tighter uppercase text-4xl sm:text-6xl md:text-8xl pointer-events-none"
          style={{
            WebkitTextStroke: "1px rgba(245, 242, 235, 0.12)",
            color: "transparent",
          }}
        >
          ALVIN SATRIA GHAZA
        </div>

        {/* Bottom: Legal & Academic Info */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-ivory-muted/70 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Alvin Satria Ghaza. {t.footer.copyright}</p>
          <p>{t.footer.program}</p>
        </div>
      </div>
    </footer>
  );
}
