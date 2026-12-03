"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeftRight,
  Building2,
  BookOpen,
  ImagePlus,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Reveal from "./motion/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { EASING } from "@/lib/motion";

const ABOUT_PHOTOS = [
  "/images/about-photo-1.jpg",
  "/images/about-photo-2.jpg",
];

export default function AboutSection() {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activePhoto, setActivePhoto] = useState(0);
  const [failedPhotos, setFailedPhotos] = useState<number[]>([]);

  const bentoFacts = [
    {
      icon: <Building2 className="h-5 w-5 text-orange" />,
      label: t.about.institution,
      value: "Politeknik Negeri Padang",
      sub: t.about.department,
    },
    {
      icon: <BookOpen className="h-5 w-5 text-orange" />,
      label: t.about.program,
      value: t.about.programName,
      sub: t.about.department,
    },
    {
      icon: <Layers className="h-5 w-5 text-orange" />,
      label: t.about.focus,
      value: t.about.focusName,
      sub: "Linux, Docker, CI/CD, IaC",
    },
    {
      icon: <MapPin className="h-5 w-5 text-orange" />,
      label: t.about.location,
      value: t.about.locationName,
      sub: t.about.timezone,
    },
  ];

  return (
    <section
      id="about"
      className="relative z-20 scroll-mt-16 bg-charcoal pt-4 pb-12 text-ivory sm:pb-16"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ivory-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E5484D]" />
            <span>{t.about.label}</span>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="text-section-title mt-3 mb-5 font-headline font-bold text-ivory text-balance sm:mb-6">
            {t.about.title}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(270px,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
          <div className="flex justify-center lg:justify-start">
            <Reveal delay={0.16} scale className="w-full max-w-[266px]">
              <div className="group relative w-full max-w-[266px]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rotate-[-3deg] rounded-2xl bg-orange/20 transition-transform duration-300 group-hover:rotate-[-5deg]"
                />

                <div className="relative aspect-[13/20] w-full">
                  <motion.button
                    type="button"
                    aria-label={t.about.swapPhoto}
                    onClick={() =>
                      setActivePhoto((current) => (current === 0 ? 1 : 0))
                    }
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                    className="absolute inset-0 block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal"
                  >
                    {ABOUT_PHOTOS.map((photo, index) => {
                      const isActive = activePhoto === index;
                      const isMissing = failedPhotos.includes(index);

                      return (
                        <motion.div
                          key={photo}
                          aria-hidden="true"
                          initial={false}
                          animate={{
                            x: isActive ? 0 : 10,
                            y: isActive ? 0 : 10,
                            rotate: isActive ? 0 : -3,
                            scale: isActive ? 1 : 0.96,
                            opacity: isActive ? 1 : 0.82,
                          }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.65,
                            ease: EASING,
                          }}
                          style={{
                            zIndex: isActive ? 2 : 1,
                            pointerEvents: "none",
                          }}
                          className="absolute inset-0 flex flex-col rounded-2xl border border-border-light bg-ivory-surface p-3 shadow-md sm:p-3"
                        >
                          <div className="flex items-center justify-between gap-2 border-b border-border-light pb-2">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                              {t.about.snapshot}
                            </span>
                            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[9px] uppercase tracking-wide text-orange">
                              <ArrowLeftRight
                                aria-hidden="true"
                                className="h-3.5 w-3.5"
                              />
                              {t.about.swapPhoto}
                            </span>
                            <Sparkles className="h-4 w-4 shrink-0 text-orange" />
                          </div>

                          <div className="relative mt-2 aspect-[3/4] w-full shrink-0 overflow-hidden rounded-xl border border-border-light bg-ivory">
                            {isMissing ? (
                              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ivory-surface px-4 text-center text-ink-muted">
                                <ImagePlus
                                  aria-hidden="true"
                                  className="h-7 w-7 text-orange"
                                />
                                <span className="font-body text-xs">
                                  {t.about.photoMissing}
                                </span>
                                <code className="break-all font-mono text-[10px] text-charcoal">
                                  {photo}
                                </code>
                              </div>
                            ) : (
                              <Image
                                src={photo}
                                alt={t.about.portraitAlt}
                                fill
                                sizes="(max-width: 640px) 80vw, 280px"
                                onError={() =>
                                  setFailedPhotos((current) =>
                                    current.includes(index)
                                      ? current
                                      : [...current, index],
                                  )
                                }
                                className="object-cover object-center"
                              />
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-2 border-t border-border-light pt-2 font-mono text-[9px] text-ink-muted">
                            <div className="flex min-w-0 flex-col">
                              <span className="truncate">
                                POLITEKNIK NEGERI PADANG
                              </span>
                              <span className="truncate font-semibold text-orange">
                                {t.about.programName}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.button>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="flex w-full max-w-[42rem] flex-col gap-3 lg:pt-1">
            <div className="flex max-w-[40rem] flex-col gap-3 font-body text-base leading-[1.65] text-ivory md:text-[1.03rem]">
              {t.about.bio.map((para, idx) => (
                <Reveal key={idx} delay={0.24 + idx * 0.12}>
                  <p
                    className={
                      idx === 0 ? "font-medium text-ivory" : "text-ivory-muted"
                    }
                  >
                    {para}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-2">
              {bentoFacts.map((fact, idx) => (
                <Reveal
                  key={fact.label}
                  delay={0.4 + idx * 0.07}
                  scale
                  className="h-full"
                >
                  <div className="flex h-full min-h-[104px] flex-col gap-1.5 rounded-xl border border-border-light bg-ivory-surface p-3 transition-all duration-200 hover:border-orange hover:shadow-sm sm:p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                        {fact.label}
                      </span>
                      {fact.icon}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <h4 className="font-headline text-sm font-bold text-charcoal sm:text-base">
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
