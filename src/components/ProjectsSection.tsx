"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { siGithub } from "simple-icons";
import { portfolioData } from "@/data/portfolioData";
import Reveal from "./motion/Reveal";
import TiltCard from "./motion/TiltCard";

type FilterCategory = "all" | "devops" | "web" | "system";

const filterTabs: { label: string; value: FilterCategory }[] = [
  { label: "All Works", value: "all" },
  { label: "DevOps & Cloud", value: "devops" },
  { label: "Web Applications", value: "web" },
  { label: "Systems & Network", value: "system" },
];

export default function ProjectsSection() {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === "all") return true;
    return p.category === activeFilter;
  });

  return (
    <section
      id="projects"
      className="relative z-20 -mt-8 rounded-t-[36px] border-t border-border-dark bg-charcoal py-24 text-ivory shadow-2xl"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Label */}
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ivory-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            <span>06 / Projects</span>
          </div>
        </Reveal>

        {/* Section Headline & Filter Controls */}
        <Reveal delay={0.1}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-3 mb-12">
            <div>
              <h2 className="text-section-title font-headline font-bold text-ivory text-balance">
                Selected <span className="font-serif italic font-normal text-orange">work</span> &amp;{" "}
                engineering <span className="font-serif italic font-normal text-orange">builds</span>.
              </h2>
              <p className="font-body text-base text-ivory-muted mt-2 max-w-xl">
                Eksplorasi infrastruktur kontainer, otomatisasi pipeline, dan sistem berbasis web.
              </p>
            </div>

            {/* Filter Pills with Animated Selection */}
            <div
              role="tablist"
              aria-label="Filter proyek berdasarkan kategori"
              className="flex flex-wrap items-center gap-2 rounded-full border border-border-dark bg-surface p-1.5 self-start md:self-auto"
            >
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveFilter(tab.value)}
                    className={`relative rounded-full px-4 py-2 font-mono text-xs font-medium transition-colors ${
                      isActive ? "text-charcoal font-semibold" : "text-ivory-muted hover:text-ivory"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeFilterPill"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-orange z-0 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Animated Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => {
              const isFeatured = proj.featured;
              const cardContent = (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-xs font-bold text-orange">
                        {proj.projectNumber ? `PROJECT #${proj.projectNumber}` : "PROJECT"}
                      </span>
                      <h3 className="font-headline text-xl font-bold text-ivory sm:text-2xl">
                        {proj.title}
                      </h3>
                    </div>
                    {isFeatured && (
                      <span className="shrink-0 rounded-full bg-orange/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-orange">
                        Featured
                      </span>
                    )}
                  </div>

                  {proj.description && (
                    <p className="mt-3 font-body text-sm leading-relaxed text-ivory-muted">
                      {proj.description}
                    </p>
                  )}

                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {proj.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-border-dark bg-charcoal px-2.5 py-1 font-mono text-xs text-ivory"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto flex items-center gap-2 border-t border-border-dark pt-4">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill={`#${siGithub.hex}`} aria-hidden="true">
                      <path d={siGithub.path} />
                    </svg>
                    <span className="font-mono text-xs font-semibold text-ivory transition-colors group-hover:text-orange">
                      GitHub Repository
                    </span>
                    <ExternalLink className="ms-auto h-3.5 w-3.5 text-ivory-muted" aria-hidden="true" />
                  </div>
                </>
              );

              return (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45 }}
                  className={`flex flex-col ${isFeatured ? "md:col-span-2" : ""}`}
                >
                  <TiltCard className="h-full">
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${proj.title} — GitHub repository`}
                      className="group flex h-full flex-col rounded-3xl border border-border-dark bg-surface p-6 shadow-lg transition-colors hover:border-orange/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange sm:p-8"
                    >
                      {cardContent}
                    </a>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
