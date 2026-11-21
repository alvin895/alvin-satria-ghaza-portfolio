"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import HeroPhoto from "./HeroPhoto";
import Marquee from "./motion/Marquee";
import MagneticButton from "./motion/MagneticButton";
import { EASING } from "@/lib/motion";

export default function HeroSection() {
  const { personalInfo, socialLinks } = portfolioData;

  const marqueeKeywords = [
    "DevOps",
    "Linux Systems",
    "Cloud Architecture",
    "CI/CD Automation",
    "Docker Containers",
    "Computer Engineering",
    "Networking",
    "Continuous Learning",
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-charcoal text-ivory flex flex-col justify-between pt-24 sm:pt-28 pb-6 bg-dotted-grid"
    >
      {/* Background Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[550px] w-[550px] rounded-full bg-orange/[0.06] blur-[120px]"
      />

      {/* Main Two-Column Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 my-auto">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Copy & Actions */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Status Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASING }}
              className="inline-flex items-center gap-2 self-start rounded-full border border-border-dark bg-surface/90 px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
              </span>
              <span className="font-mono text-xs font-medium tracking-wide text-ivory-muted">
                {personalInfo.statusBadge}
              </span>
            </motion.div>

            {/* Large Mixed-Font Headline with Masked Slide-Up */}
            <div className="flex flex-col gap-2 overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: EASING }}
                className="text-hero font-headline font-bold text-ivory text-balance"
              >
                Building <span className="font-serif italic font-normal text-orange">reliable</span> systems &amp;{" "}
                <span className="font-serif italic font-normal text-orange">cloud</span> scale.
              </motion.h1>
            </div>

            {/* Name & Academic Role Line */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: EASING }}
              className="flex flex-col gap-1"
            >
              <h2 className="font-headline text-xl sm:text-2xl font-semibold text-ivory">
                {personalInfo.fullName}
              </h2>
              <p className="font-mono text-xs tracking-wider text-orange uppercase">
                {personalInfo.role} • {personalInfo.institution}
              </p>
            </motion.div>

            {/* Left-Bordered Tagline Quote */}
            <motion.blockquote
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: EASING }}
              className="border-l-2 border-orange pl-4 italic font-body text-base sm:text-lg text-ivory-muted max-w-xl"
            >
              &ldquo;{personalInfo.headlineTagline}&rdquo;
            </motion.blockquote>

            {/* Two CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: EASING }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-orange px-7 py-3.5 font-body text-sm font-semibold text-charcoal shadow-sm transition-all hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] hover-glow"
                >
                  <span>View Projects</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#education"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border-dark bg-surface/80 px-7 py-3.5 font-body text-sm font-medium text-ivory transition-all hover:border-orange hover:text-orange hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Explore My Journey</span>
                  <ArrowDown className="h-4 w-4 text-orange" />
                </a>
              </MagneticButton>
            </motion.div>

            {/* Circular Outlined Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: EASING }}
              className="flex items-center gap-3 pt-4 border-t border-border-dark"
            >
              <span className="font-mono text-xs text-ivory-muted pr-1">Connect:</span>

              {/* GitHub */}
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile of Alvin Satria Ghaza"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory transition-all hover:scale-110 hover:border-orange hover:bg-orange hover:text-charcoal"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile of Alvin Satria Ghaza"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory transition-all hover:scale-110 hover:border-orange hover:bg-orange hover:text-charcoal"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile of Alvin Satria Ghaza"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory transition-all hover:scale-110 hover:border-orange hover:bg-orange hover:text-charcoal"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href={socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp of Alvin Satria Ghaza"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory transition-all hover:scale-110 hover:border-orange hover:bg-orange hover:text-charcoal"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
              </a>
            </motion.div>
          </div>

          {/* Right Column: HeroPhoto Component with Parallax Wrapper */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASING }}
            className="flex justify-center lg:col-span-5"
          >
            <HeroPhoto />
          </motion.div>
        </div>
      </div>

      {/* Bottom Section: Scroll Indicator + Infinite Marquee Strip */}
      <div className="relative z-10 w-full mt-12 flex flex-col gap-6">
        {/* Animated Scroll Indicator */}
        <div className="flex justify-center">
          <a
            href="#about"
            aria-label="Scroll down to About section"
            className="group flex flex-col items-center gap-1.5 text-ivory-muted hover:text-orange transition-colors"
          >
            <span className="font-mono text-[10px] tracking-widest uppercase">Scroll</span>
            <ChevronDown className="h-4 w-4 animate-bounce text-orange" />
          </a>
        </div>

        {/* Infinite Keyword Marquee Strip */}
        <div className="border-y border-border-dark bg-surface/60 py-3 backdrop-blur-sm">
          <Marquee speed={32} direction="left">
            {marqueeKeywords.map((keyword, index) => (
              <div key={index} className="flex items-center gap-6">
                <span className="font-mono text-xs uppercase tracking-widest text-ivory/80">
                  {keyword}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
