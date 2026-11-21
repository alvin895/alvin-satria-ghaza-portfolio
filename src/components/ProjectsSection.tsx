"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, Code2, Server, Laptop, Layers } from "lucide-react";
import Image from "next/image";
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

  const getProjectIcon = (category: string) => {
    switch (category) {
      case "devops":
        return <Server className="h-8 w-8 text-orange" />;
      case "web":
        return <Laptop className="h-8 w-8 text-orange" />;
      case "system":
        return <Layers className="h-8 w-8 text-orange" />;
      default:
        return <Code2 className="h-8 w-8 text-orange" />;
    }
  };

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
                    <article className="h-full rounded-3xl border border-border-dark bg-surface overflow-hidden flex flex-col justify-between hover:border-orange/60 transition-colors shadow-lg">
                      <div className={`${isFeatured ? "grid grid-cols-1 lg:grid-cols-12" : "flex flex-col"}`}>
                        {/* Project Screenshot / Schematic Area */}
                        <div
                          className={`aspect-[16/10] bg-surface-raised border-b lg:border-b-0 border-border-dark flex flex-col items-center justify-center gap-3 p-8 text-center relative overflow-hidden ${
                            isFeatured ? "lg:col-span-6 lg:border-r" : ""
                          }`}
                        >
                          {proj.image ? (
                            <Image
                              src={proj.image}
                              alt={proj.title}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <>
                              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-charcoal border border-border-dark shadow-inner">
                                {getProjectIcon(proj.category)}
                              </div>
                              <span className="font-mono text-xs text-ivory-muted uppercase tracking-wider">
                                ARCHITECTURAL BLUEPRINT • {proj.projectNumber}
                              </span>
                            </>
                          )}

                          {/* Category Badge */}
                          <div className="absolute top-4 left-4 rounded-full border border-border-dark bg-charcoal/80 px-3 py-1 font-mono text-[10px] text-orange uppercase tracking-wider backdrop-blur-sm">
                            {proj.category}
                          </div>
                        </div>

                        {/* Project Details */}
                        <div
                          className={`p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                            isFeatured ? "lg:col-span-6" : ""
                          }`}
                        >
                          <div className="flex flex-col gap-3">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs font-bold text-orange">
                                PROJECT #{proj.projectNumber}
                              </span>
                              {isFeatured && (
                                <span className="rounded-full bg-orange/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-orange">
                                  Featured
                                </span>
                              )}
                            </div>

                            <h3 className="font-headline text-xl sm:text-2xl font-bold text-ivory">
                              {proj.title}
                            </h3>

                            <p className="font-body text-xs sm:text-sm text-ivory-muted leading-relaxed">
                              {proj.description}
                            </p>

                            {/* Tech Stack Pills */}
                            <div className="flex flex-wrap gap-1.5 pt-2">
                              {proj.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2.5 py-1 rounded-md border border-border-dark bg-charcoal font-mono text-xs text-ivory"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Action Links */}
                          <div className="flex items-center gap-4 pt-4 border-t border-border-dark">
                            <a
                              href={proj.githubUrl || "https://github.com"}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ivory hover:text-orange transition-colors"
                            >
                              <span>GitHub Repo</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>

                            <a
                              href={proj.demoUrl || "#projects"}
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-ivory-muted hover:text-orange transition-colors"
                            >
                              <span>Live Demo</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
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
