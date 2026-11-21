"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { GraduationCap, School, Briefcase, Sparkles, Image as ImageIcon } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import Reveal from "./motion/Reveal";

export default function EducationSection() {
  const { educationJourney, internship, activities } = portfolioData;
  const timelineRef = useRef<HTMLDivElement>(null);

  // Vertical timeline line scroll-fill animation
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 50%"],
  });

  const lineHeight = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 24,
  });

  return (
    <section
      id="education"
      className="relative z-20 -mt-8 rounded-t-[36px] border-t border-border-dark bg-charcoal py-24 text-ivory shadow-2xl"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Label */}
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ivory-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            <span>03 / My Journey</span>
          </div>
        </Reveal>

        {/* Section Headline */}
        <Reveal delay={0.1}>
          <h2 className="text-section-title font-headline font-bold text-ivory mt-3 mb-16 text-balance">
            Milestones in <span className="font-serif italic font-normal text-orange">education</span> &amp;{" "}
            hands-on <span className="font-serif italic font-normal text-orange">activities</span>.
          </h2>
        </Reveal>

        {/* Central Flowchart Timeline */}
        <div ref={timelineRef} className="relative mb-20">
          {/* Background Track Line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-border-dark"
          />
          <div
            aria-hidden="true"
            className="md:hidden absolute left-4 top-4 bottom-4 w-[2px] bg-border-dark"
          />

          {/* Animated Orange Fill Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineHeight }}
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-orange origin-top shadow-[0_0_12px_rgba(255,113,56,0.6)]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineHeight }}
            className="md:hidden absolute left-4 top-4 bottom-4 w-[2px] bg-orange origin-top shadow-[0_0_12px_rgba(255,113,56,0.6)]"
          />

          <div className="flex flex-col gap-12 md:gap-16">
            {educationJourney.map((stage, index) => {
              const isEven = index % 2 === 0; // 0, 2 left; 1, 3 right
              const isActive = stage.isActive;

              return (
                <div
                  key={stage.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-center pl-10 md:pl-0"
                >
                  {/* Central Node Pin */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-2.5 md:left-1/2 md:-translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2 rounded-full ring-4 ring-charcoal z-10 transition-all duration-300 ${
                      isActive
                        ? "h-4 w-4 bg-orange shadow-[0_0_16px_rgba(255,113,56,0.9)]"
                        : "h-3.5 w-3.5 bg-surface border-2 border-ivory-muted"
                    }`}
                  />

                  {/* Horizontal Branch Connectors */}
                  <span
                    aria-hidden="true"
                    className={`md:hidden absolute left-4 top-9 w-6 h-px ${
                      isActive ? "bg-orange" : "bg-border-dark"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-px ${
                      isEven ? "right-1/2 w-8" : "left-1/2 w-8"
                    } ${isActive ? "bg-orange" : "bg-border-dark"}`}
                  />

                  {/* Timeline Card */}
                  <div
                    className={`${
                      isEven
                        ? "md:col-start-1 md:text-left"
                        : "md:col-start-2 md:order-2"
                    }`}
                  >
                    <Reveal delay={0.15 + index * 0.08} direction={isEven ? "left" : "right"}>
                      <article
                        className={`overflow-hidden rounded-2xl bg-surface border transition-all duration-300 ${
                          isActive
                            ? "border-orange/60 shadow-[0_0_32px_rgba(255,113,56,0.14)]"
                            : "border-border-dark hover:border-orange/40 hover:shadow-lg"
                        }`}
                      >
                        {/* Photo / Institution Placeholder Banner */}
                        <div className="aspect-[16/8] bg-surface-raised border-b border-border-dark flex flex-col items-center justify-center gap-2 p-5 text-center">
                          {isActive ? (
                            <GraduationCap className="h-8 w-8 text-orange" />
                          ) : (
                            <School className="h-8 w-8 text-ivory-muted" />
                          )}
                          <span className="font-mono text-xs text-ivory-muted">
                            {stage.institution} • {stage.stageCode}
                          </span>
                        </div>

                        {/* Card Content */}
                        <div className="p-6 flex flex-col gap-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-mono text-xs font-semibold ${
                                isActive ? "text-orange" : "text-ivory-muted"
                              }`}
                            >
                              {stage.stageCode}
                            </span>
                            <span className="font-mono text-xs text-ivory-muted">
                              {stage.period}
                            </span>
                          </div>
                          <h3 className="font-headline text-lg font-bold text-ivory">
                            {stage.title}
                          </h3>
                          <p className="font-body text-xs text-ivory-muted leading-relaxed">
                            {stage.description}
                          </p>
                        </div>
                      </article>
                    </Reveal>
                  </div>

                  {/* Context Milestone Descriptor on Opposite Column */}
                  <div
                    className={`hidden md:flex flex-col gap-1.5 ${
                      isEven
                        ? "md:col-start-2 md:items-start md:pl-6 text-left"
                        : "md:col-start-1 md:order-1 md:items-end md:pr-6 text-right"
                    }`}
                  >
                    <Reveal delay={0.2 + index * 0.08} direction={isEven ? "right" : "left"}>
                      <span className="font-mono text-xs uppercase tracking-widest text-orange font-semibold">
                        {stage.subtitle}
                      </span>
                      <p className="font-body text-xs text-ivory-muted max-w-xs">
                        {stage.description}
                      </p>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Split: Internship & Activities Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 border-t border-border-dark">
          {/* Internship Card */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Reveal>
              <h3 className="font-headline text-xl font-bold text-ivory flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-orange" />
                <span>Internship</span>
              </h3>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-2xl bg-surface border border-border-dark p-6 flex flex-col gap-3 hover:border-orange/50 transition-all">
                <span className="font-mono text-xs font-semibold text-orange">
                  {internship.period}
                </span>
                <h4 className="font-headline text-base font-semibold text-ivory">
                  {internship.title}
                </h4>
                <p className="font-body text-xs text-ivory-muted">
                  {internship.companyOrOrganization}
                </p>
                <p className="font-body text-xs text-ivory-muted leading-relaxed pt-3 border-t border-border-dark">
                  {internship.description}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Activities Row */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <Reveal delay={0.15}>
              <h3 className="font-headline text-xl font-bold text-ivory flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-orange" />
                <span>Activities &amp; Workshops</span>
              </h3>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {activities.map((act, idx) => (
                <Reveal key={act.id} delay={0.2 + idx * 0.08}>
                  <article className="rounded-2xl bg-surface border border-border-dark overflow-hidden flex flex-col hover:border-orange/50 transition-all h-full">
                    <div className="aspect-[4/3] bg-surface-raised border-b border-border-dark flex flex-col items-center justify-center gap-1.5 p-4 text-center">
                      <ImageIcon className="h-6 w-6 text-ivory-muted" />
                      <span className="font-mono text-[10px] text-ivory-muted">
                        ACTIVITY PHOTO
                      </span>
                    </div>
                    <div className="p-4 flex flex-col gap-2 flex-1 justify-between">
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-[10px] font-semibold text-orange">
                          {act.date}
                        </span>
                        <h4 className="font-headline text-xs font-semibold text-ivory">
                          {act.title}
                        </h4>
                      </div>
                      <p className="font-body text-[11px] text-ivory-muted leading-relaxed">
                        {act.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
