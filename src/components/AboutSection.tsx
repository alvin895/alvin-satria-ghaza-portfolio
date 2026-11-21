"use client";

import { Building2, BookOpen, Layers, MapPin, Sparkles, User } from "lucide-react";
import Image from "next/image";
import { portfolioData, heroPhotos } from "@/data/portfolioData";
import Reveal from "./motion/Reveal";

export default function AboutSection() {
  const { personalInfo } = portfolioData;

  const bentoFacts = [
    {
      icon: <Building2 className="h-5 w-5 text-orange" />,
      label: "Institution",
      value: personalInfo.institution,
      sub: "Jurusan Teknologi Informasi",
    },
    {
      icon: <BookOpen className="h-5 w-5 text-orange" />,
      label: "Program",
      value: personalInfo.studyProgram,
      sub: "Diploma 3 Rekayasa Komputer",
    },
    {
      icon: <Layers className="h-5 w-5 text-orange" />,
      label: "Specialization",
      value: personalInfo.interest,
      sub: "Linux, Docker, CI/CD, IaC",
    },
    {
      icon: <MapPin className="h-5 w-5 text-orange" />,
      label: "Location",
      value: personalInfo.location,
      sub: "Waktu Indonesia Barat (WIB)",
    },
  ];

  return (
    <section
      id="about"
      className="relative z-20 -mt-8 rounded-t-[36px] border-t border-border-light bg-ivory py-24 text-charcoal shadow-2xl"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Label */}
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            <span>02 / About Me</span>
          </div>
        </Reveal>

        {/* Editorial Section Headline */}
        <Reveal delay={0.1}>
          <h2 className="text-section-title font-headline font-bold text-charcoal mt-3 mb-12 text-balance">
            Where I <span className="font-serif italic font-normal text-orange">study</span> &amp; what I{" "}
            <span className="font-serif italic font-normal text-orange">engineer</span>.
          </h2>
        </Reveal>

        {/* Content Grid: Photo Frame on Left + Bento on Right */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Photo in a Rotated Frame with Orange Accent */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <Reveal delay={0.2} direction="right">
              <div className="relative group">
                {/* Rotated Orange Accent Frame Behind */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-2xl bg-orange/20 rotate-[-3deg] transition-transform duration-300 group-hover:rotate-[-5deg]"
                />

                {/* White / Ivory Container */}
                <div className="relative flex aspect-[4/5] w-[290px] sm:w-[330px] flex-col justify-between rounded-2xl border border-border-light bg-ivory-surface p-6 shadow-md transition-transform duration-300 group-hover:rotate-[1deg]">
                  <div className="flex items-center justify-between border-b border-border-light pb-3">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      ARCHIVE • 2026
                    </span>
                    <Sparkles className="h-4 w-4 text-orange" />
                  </div>

                  {/* Image or Architectural Secondary Placeholder */}
                  <div className="relative my-auto flex h-[62%] w-full flex-col items-center justify-center rounded-xl border border-border-light bg-ivory overflow-hidden">
                    {heroPhotos.now ? (
                      <div className="relative h-full w-full">
                        <Image
                          src={heroPhotos.now}
                          alt="Alvin Satria Ghaza secondary view"
                          fill
                          sizes="330px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-center p-4">
                        <User className="h-10 w-10 text-ink-muted stroke-[1.25]" />
                        <span className="font-mono text-[11px] text-ink-muted">
                          SECONDARY PORTRAIT
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-border-light pt-3 font-mono text-[11px] text-ink-muted">
                    <span>POLITEKNIK NEGERI PADANG</span>
                    <span className="font-semibold text-orange">TEKNIK KOMPUTER</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Bio Paragraphs & Bento Fact Cards */}
          <div className="flex flex-col gap-8 lg:col-span-7">
            {/* Bio Copy */}
            <Reveal delay={0.25}>
              <div className="flex flex-col gap-4 font-body text-base sm:text-lg leading-relaxed text-charcoal">
                {personalInfo.bioParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 ? "text-charcoal font-medium" : "text-ink-muted"}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Bento Fact Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {bentoFacts.map((fact, idx) => (
                <Reveal key={fact.label} delay={0.3 + idx * 0.08}>
                  <div className="flex flex-col gap-2 rounded-xl border border-border-light bg-ivory-surface p-5 transition-all duration-200 hover:border-orange hover:shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                        {fact.label}
                      </span>
                      {fact.icon}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <h4 className="font-headline text-base font-bold text-charcoal">
                        {fact.value}
                      </h4>
                      <p className="font-body text-xs text-ink-muted">
                        {fact.sub}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
