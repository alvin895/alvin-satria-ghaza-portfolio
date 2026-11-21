"use client";

import { motion } from "framer-motion";
import { Download, Compass, User } from "lucide-react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolioData";

export default function HeroSection() {
  const { personalInfo, socialLinks } = portfolioData;

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[#191C20] py-16 text-[#F7F8FA] flex items-center lg:py-24"
    >
      {/* Background Architectural Glow & Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-end overflow-hidden"
      >
        <div className="relative flex h-full w-full items-center justify-center lg:w-3/4 lg:justify-end lg:pr-12">
          {/* Subtle Cobalt Glow */}
          <div className="absolute right-1/4 top-1/4 h-96 w-96 rounded-full bg-[#4F8CFF]/10 blur-3xl" />

          {/* Portrait Container behind text (Desktop) */}
          <div className="relative hidden lg:flex h-[80%] max-h-[500px] w-full max-w-[460px] flex-col items-center justify-center rounded-xl border border-[#2E333B]/60 bg-[#21252B]/60 p-8 backdrop-blur-[2px]">
            {personalInfo.heroPortraitUrl ? (
              <div className="relative h-full w-full overflow-hidden rounded-lg">
                <Image
                  src={personalInfo.heroPortraitUrl}
                  alt={personalInfo.fullName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                  priority
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-4 text-center">
                <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#2E333B] bg-[#292E36]/80 text-[#9CA3AF]">
                  <User className="h-16 w-16 stroke-[1.25]" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#4F8CFF]">
                    Portrait Placeholder • Hero
                  </span>
                  <span className="font-body text-xs text-[#9CA3AF]">
                    Tempat foto profil utama (mudah diganti di data)
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Readability Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#191C20] via-[#191C20]/90 to-[#191C20]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#191C20] via-transparent to-[#191C20]/60" />
      </div>

      {/* Foreground Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6 lg:col-span-8"
          >
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs font-medium tracking-widest text-[#4F8CFF] uppercase">
                Hello, I&apos;m
              </span>
              <h1 className="font-headline text-4xl font-bold tracking-tight text-[#F7F8FA] sm:text-5xl lg:text-6xl text-balance">
                {personalInfo.fullName}
              </h1>
              <p className="font-headline text-xl font-semibold text-[#F7F8FA] sm:text-2xl">
                {personalInfo.role}
              </p>
              <p className="font-body text-base text-[#9CA3AF] sm:text-lg max-w-prose">
                {personalInfo.headlineTagline}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={personalInfo.cvPath}
                download
                className="inline-flex items-center justify-center gap-2 rounded bg-[#4F8CFF] px-6 py-3 font-body text-sm font-semibold text-[#191C20] transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F8CFF]"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </a>

              <a
                href="#education"
                className="inline-flex items-center justify-center gap-2 rounded border border-[#2E333B] bg-[#191C20]/80 px-6 py-3 font-body text-sm font-medium text-[#F7F8FA] transition hover:border-[#4F8CFF] hover:text-[#4F8CFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F8CFF]"
              >
                <Compass className="h-4 w-4 text-[#4F8CFF]" />
                <span>Explore My Journey</span>
              </a>
            </div>

            {/* Authentic Social Logo Buttons */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[#2E333B]/80 pt-5">
              {/* GitHub */}
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 rounded border border-[#2E333B] bg-[#21252B]/90 px-3.5 py-2 font-mono text-xs text-[#F7F8FA] transition hover:border-[#4F8CFF] hover:text-[#4F8CFF]"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path>
                </svg>
                <span>GitHub</span>
              </a>

              {/* LinkedIn */}
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 rounded border border-[#2E333B] bg-[#21252B]/90 px-3.5 py-2 font-mono text-xs text-[#F7F8FA] transition hover:border-[#4F8CFF] hover:text-[#4F8CFF]"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
                </svg>
                <span>LinkedIn</span>
              </a>

              {/* Instagram */}
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center gap-2 rounded border border-[#2E333B] bg-[#21252B]/90 px-3.5 py-2 font-mono text-xs text-[#F7F8FA] transition hover:border-[#4F8CFF] hover:text-[#4F8CFF]"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"></path>
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </motion.div>

          {/* Mobile Profile Frame (shows below on small screens) */}
          <div className="flex justify-center lg:hidden lg:col-span-4">
            <div className="flex aspect-square w-full max-w-[280px] flex-col items-center justify-center rounded-xl border border-[#2E333B] bg-[#21252B]/80 p-6 text-center">
              {personalInfo.heroPortraitUrl ? (
                <div className="relative h-full w-full overflow-hidden rounded-lg">
                  <Image
                    src={personalInfo.heroPortraitUrl}
                    alt={personalInfo.fullName}
                    fill
                    sizes="(max-width: 640px) 240px, 280px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#2E333B] bg-[#292E36] text-[#9CA3AF]">
                    <User className="h-10 w-10" />
                  </div>
                  <span className="font-mono text-xs text-[#4F8CFF]">
                    Portrait Placeholder
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
