"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Download } from "lucide-react";
import { heroPhotos, portfolioData } from "@/data/portfolioData";
import WorkflowSection from "./WorkflowSection";
import { useLanguage } from "@/i18n/LanguageProvider";
import SystemStatus from "./SystemStatus";
import MagneticButton from "./motion/MagneticButton";
import Reveal from "./motion/Reveal";

type CvAvailability = "checking" | "available" | "missing" | "error";

export default function HeroSection() {
  const { personalInfo, socialLinks } = portfolioData;
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const tagline = t.home.tagline;
  const reduceMotion = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const homeOpacity = useTransform(scrollYProgress, (progress) =>
    reduceMotion ? 1 : 1 - Math.min(1, Math.max(0, progress)) * 0.16,
  );
  const homeScale = useTransform(scrollYProgress, (progress) =>
    reduceMotion ? 1 : 1 - Math.min(1, Math.max(0, progress)) * 0.04,
  );
  const introX = useTransform(scrollYProgress, (progress) => {
    if (reduceMotion || typeof window === "undefined") return 0;
    const distance = window.innerWidth < 768 ? 0.02 : window.innerWidth < 1250 ? 0.02 : 0.05;
    return -Math.min(1, Math.max(0, progress)) * window.innerWidth * distance;
  });
  const workflowX = useTransform(scrollYProgress, (progress) => {
    if (reduceMotion || typeof window === "undefined") return 0;
    const distance = window.innerWidth < 768 ? 0.02 : window.innerWidth < 1250 ? 0.02 : 0.05;
    return Math.min(1, Math.max(0, progress)) * window.innerWidth * distance;
  });
  const portraitX = useTransform(scrollYProgress, (progress) => {
    if (reduceMotion || typeof window === "undefined") return 0;
    const distance = window.innerWidth < 768 ? 0.045 : window.innerWidth < 1250 ? 0.07 : 0.09;
    return -Math.min(1, Math.max(0, progress)) * window.innerWidth * distance;
  });
  const [cvAvailability, setCvAvailability] = useState<CvAvailability>(
    personalInfo.cvPath ? "checking" : "missing"
  );
  const [showScrollHint, setShowScrollHint] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setShowScrollHint(progress < 0.02);
  });

  useEffect(() => {
    const cvPath = personalInfo.cvPath;
    if (!cvPath) return;

    let active = true;
    fetch(cvPath, { method: "HEAD", cache: "no-store" })
      .then((response) => {
        const isPdf = response.headers.get("content-type")?.toLowerCase().startsWith("application/pdf");
        if (active) setCvAvailability(response.ok && isPdf ? "available" : "missing");
      })
      .catch((error: unknown) => {
        console.error("Could not verify the portfolio CV file.", error);
        if (active) setCvAvailability("error");
      });

    return () => {
      active = false;
    };
  }, [personalInfo.cvPath]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-svh flex flex-col justify-between overflow-hidden bg-charcoal text-ivory selection:bg-[#E5484D] selection:text-[#101216] pt-16 sm:pt-20 lg:pt-24 pb-4 px-6"
    >
      <motion.div
        aria-hidden="true"
        className="home-scroll-portrait pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{ x: portraitX, opacity: homeOpacity, scale: homeScale }}
      >
        <Reveal className="absolute inset-0" direction="none">
          <div
            className="absolute left-[51.5%] top-0 h-[55svh] w-auto aspect-[930/1599] -translate-x-1/2 lg:inset-y-0 lg:h-auto"
            style={{
              maskImage:
                "radial-gradient(ellipse 50% 60% at 48% 68%, #000 0%, #000 50%, rgba(0,0,0,0.85) 65%, rgba(0,0,0,0.4) 82%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 50% 60% at 48% 68%, #000 0%, #000 50%, rgba(0,0,0,0.85) 65%, rgba(0,0,0,0.4) 82%, transparent 100%)",
            }}
          >
            <Image
              src={heroPhotos.now}
              alt=""
              fill
              priority
              unoptimized
              sizes="(max-width: 640px) 70vw, 850px"
              className="object-cover opacity-45 sm:opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/25 to-charcoal/35" />
            <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-transparent to-charcoal/75" />
          </div>
        </Reveal>
      </motion.div>

      {/* Background Radial Glow in Cobalt Blue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 z-[1] h-[min(82vw,320px)] w-[min(82vw,320px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E5484D]/[0.08] blur-[120px] sm:h-[500px] sm:w-[500px]"
      />

      {/* Balanced text and portrait columns on laptop; stacked content on mobile */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1120px] py-4">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
          {/* Left Column: Personal Copy, Hierarchy, CTAs & Socials */}
          <motion.div
            className="home-scroll-left min-w-0"
            style={{ x: introX, opacity: homeOpacity, scale: homeScale }}
          >
          <div className="flex flex-col gap-3 lg:pe-4">
            {/* 1. Small Label: HELLO, I'M */}
            <Reveal delay={0.05}>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E5484D]" />
                <span className="font-mono text-xs font-semibold tracking-widest text-[#E5484D] uppercase">
                  {t.home.hello}
                </span>
              </div>
            </Reveal>

            {/* 2. Main Name Headline: Alvin Satria Ghaza */}
            <Reveal delay={0.13}>
              <h1 className="max-w-full text-balance font-display text-[clamp(1.35rem,5.7vw,3.85rem)] font-normal uppercase leading-[0.98] tracking-[-0.035em] text-ivory">
                <span>Alvin </span>
                <span className="text-[#E5484D]">Satria </span>
                <span>Ghaza</span>
              </h1>
            </Reveal>

            {/* 3. Subtitle: Computer Engineering Student */}
            <Reveal delay={0.22}>
              <div className="flex flex-col items-start gap-1">
                <span className="font-headline text-lg sm:text-xl font-medium text-ivory">
                  {t.home.role}
                </span>
                <span className="font-mono text-xs font-semibold tracking-wider text-[#E5484D] uppercase">
                  {personalInfo.institution}
                </span>
              </div>
            </Reveal>

            {/* 4. Tagline: Left-Bordered Quote */}
            <div>
              <Reveal delay={0.31}>
                <blockquote className="border-s-2 border-[#E5484D] ps-4 italic font-body text-sm sm:text-base text-ivory/75 max-w-lg leading-relaxed">
                  &ldquo;{tagline}&rdquo;
                </blockquote>
              </Reveal>
              <Reveal delay={0.4}>
                <p className="mt-1.5 ps-4 font-mono text-[10px] tracking-wide text-ivory-muted">
                  {t.home.quoteBy}
                </p>
              </Reveal>
            </div>

            {/* 5. Download and tagline language controls */}
            <Reveal delay={0.49}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {cvAvailability === "available" && personalInfo.cvPath ? (
                  <MagneticButton strength={26}>
                    <a
                      href={personalInfo.cvPath}
                      download
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E5484D] px-6 py-3 font-body text-xs sm:text-sm font-semibold text-[#191C20] shadow-[0_4px_20px_rgba(229,72,77,0.25)] transition-all hover:bg-[#FF6B73] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(229,72,77,0.42)] active:scale-[0.97] focus-visible:outline-[#E5484D]"
                    >
                      <Download className="h-4 w-4" />
                      <span>{t.home.download}</span>
                    </a>
                  </MagneticButton>
                ) : (
                  <button
                    type="button"
                    disabled
                    title={t.home.cvTitle}
                    aria-busy={cvAvailability === "checking"}
                    className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full bg-[#E5484D] px-6 py-3 font-body text-xs sm:text-sm font-semibold text-[#191C20]/70"
                  >
                    <Download className="h-4 w-4" />
                    <span>{t.home.download}</span>
                  </button>
                )}
                <div className="sm:hidden"><SystemStatus /></div>
              </div>
            </Reveal>
            {(cvAvailability === "missing" || cvAvailability === "error") && (
              <Reveal delay={0.55}>
                <p className="-mt-2 font-mono text-[10px] text-ivory/50">
                  {t.home.cvMissing}
                </p>
              </Reveal>
            )}

            {/* 6. Social Links (GitHub, LinkedIn, Instagram) */}
            <Reveal delay={0.62}>
              <div className="flex items-center gap-5 border-t border-border-dark pt-3">
                <span className="pe-1 font-mono text-xs text-ivory/50">{t.home.connect}</span>

              {/* GitHub */}
              <SocialProfile
                href={getProfileHref(socialLinks.github, "github.com")}
                label="Visit Alvin's GitHub profile"
                unavailableLabel={t.common.socialUnavailable}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory transition-all hover:scale-105 hover:border-[#E5484D] hover:bg-[#E5484D]/10 hover:shadow-[0_0_16px_rgba(229,72,77,0.28)]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </SocialProfile>

              {/* LinkedIn */}
              <SocialProfile
                href={getProfileHref(socialLinks.linkedin, "linkedin.com")}
                label="Visit Alvin's LinkedIn profile"
                unavailableLabel={t.common.socialUnavailable}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-dark bg-surface text-[#0A66C2] transition-all hover:scale-105 hover:border-[#0A66C2] hover:bg-[#0A66C2]/10 hover:shadow-[0_0_16px_rgba(10,102,194,0.28)]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </SocialProfile>

              {/* Instagram */}
              <SocialProfile
                href={getProfileHref(socialLinks.instagram, "instagram.com")}
                label="Visit Alvin's Instagram profile"
                unavailableLabel={t.common.socialUnavailable}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-dark bg-surface text-[#E1306C] transition-all hover:scale-105 hover:border-[#E5484D] hover:bg-[#E5484D]/10 hover:shadow-[0_0_16px_rgba(229,72,77,0.28)]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </SocialProfile>
              </div>
            </Reveal>
          </div>
          </motion.div>

          {/* Right Column: Compact interactive development pipeline */}
          <motion.div
            className="home-scroll-right min-w-0"
            style={{ x: workflowX, opacity: homeOpacity, scale: homeScale }}
          >
            <Reveal delay={0.38} scale className="min-w-0">
              <WorkflowSection compact />
            </Reveal>
          </motion.div>
        </div>
      </div>

      {/* Bottom: Clean, Elegant Scroll Indicator (Lightweight & Uncluttered) */}
      <div
        aria-hidden={!showScrollHint}
        className={`relative z-10 w-full flex justify-center pb-2 transition-opacity duration-200 ${
          showScrollHint ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <Reveal delay={0.74}>
          <a
            href="#about"
            aria-label={t.home.scrollToAbout}
            className="group flex flex-col items-center gap-1 text-ivory/50 hover:text-[#E5484D] transition-colors"
          >
            <span className="font-mono text-[10px] tracking-widest uppercase">
              {t.home.scroll}
            </span>
            <ChevronDown className="h-4 w-4 text-[#E5484D] animate-bounce" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function getProfileHref(value: string, hostname: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      url.hostname.replace(/^www\./, "") === hostname &&
      url.pathname !== "/"
      ? value
      : undefined;
  } catch {
    return undefined;
  }
}

function SocialProfile({
  href,
  label,
  unavailableLabel,
  className,
  children,
}: {
  href?: string;
  label: string;
  unavailableLabel: string;
  className: string;
  children: ReactNode;
}) {
  if (!href) {
    return (
      <span role="img" aria-label={`${label}: ${unavailableLabel}`} title={unavailableLabel} className={className}>
        {children}
      </span>
    );
  }

  return (
    <MagneticButton strength={11}>
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={className}>
        {children}
      </a>
    </MagneticButton>
  );
}
