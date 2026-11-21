"use client";

import { motion } from "framer-motion";
import {
  Terminal,
  Container,
  GitBranch,
  Code2,
  Cpu,
  Layers,
  Workflow,
  Network,
  Globe,
  Server,
  TrendingUp,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import Reveal from "./motion/Reveal";
import Marquee from "./motion/Marquee";

export default function SkillsSection() {
  const { techStack, currentlyLearning, learningRoadmap, toolsMarquee } = portfolioData;

  const getTechIcon = (iconType: string) => {
    switch (iconType) {
      case "terminal":
        return <Terminal className="h-6 w-6 text-orange" />;
      case "container":
        return <Container className="h-6 w-6 text-orange" />;
      case "git":
        return <GitBranch className="h-6 w-6 text-orange" />;
      case "workflow":
        return <Workflow className="h-6 w-6 text-orange" />;
      case "network":
        return <Network className="h-6 w-6 text-orange" />;
      case "server":
        return <Server className="h-6 w-6 text-orange" />;
      case "web":
        return <Globe className="h-6 w-6 text-orange" />;
      case "react":
        return <Layers className="h-6 w-6 text-orange" />;
      case "next":
        return (
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-surface-raised font-headline text-xs font-bold text-ivory">
            N
          </span>
        );
      case "ts":
        return (
          <span className="flex h-6 w-6 items-center justify-center rounded bg-surface-raised font-mono text-xs font-bold text-orange">
            TS
          </span>
        );
      case "python":
        return <Code2 className="h-6 w-6 text-orange" />;
      default:
        return <Cpu className="h-6 w-6 text-orange" />;
    }
  };

  return (
    <section
      id="skills"
      className="relative z-20 -mt-8 rounded-t-[36px] border-t border-border-dark bg-charcoal py-24 text-ivory shadow-2xl overflow-hidden"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Label */}
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ivory-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            <span>05 / Skills &amp; Learning</span>
          </div>
        </Reveal>

        {/* Section Headline */}
        <Reveal delay={0.1}>
          <h2 className="text-section-title font-headline font-bold text-ivory mt-3 mb-16 text-balance">
            Mastering <span className="font-serif italic font-normal text-orange">systems</span> &amp;{" "}
            modern <span className="font-serif italic font-normal text-orange">tooling</span>.
          </h2>
        </Reveal>

        {/* Unequal Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          {/* Bento Item 1: Core Tech & Tooling Chips (8 Cols) */}
          <div className="lg:col-span-8 flex flex-col justify-between rounded-3xl border border-border-dark bg-surface p-6 sm:p-8">
            <div className="flex flex-col gap-1 mb-6">
              <span className="font-mono text-xs uppercase tracking-wider text-orange font-semibold">
                CORE COMPETENCIES
              </span>
              <h3 className="font-headline text-xl sm:text-2xl font-bold text-ivory">
                Applied Technologies
              </h3>
              <p className="font-body text-xs text-ivory-muted">
                Alat dan teknologi yang aktif digunakan dalam praktikum laboratorium dan proyek rekayasa sistem.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-border-dark bg-charcoal/60 p-4 transition-all duration-200 hover:border-orange/60 hover:bg-surface-raised"
                >
                  <div className="flex w-full items-center justify-between">
                    {getTechIcon(tech.iconType)}
                    {tech.badge && (
                      <span className="rounded bg-surface-raised px-1.5 py-0.5 font-mono text-[9px] text-ivory-muted">
                        {tech.badge}
                      </span>
                    )}
                  </div>
                  <span className="font-headline text-sm font-semibold text-ivory">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bento Item 2: Orange Highlight "Currently Learning" Card (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl border border-orange/50 bg-gradient-to-b from-surface to-surface-raised p-6 sm:p-8 shadow-[0_0_32px_rgba(255,113,56,0.12)]">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/15 px-3 py-1 font-mono text-xs font-semibold text-orange">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>In Progress</span>
                </span>
                <span className="font-mono text-[10px] text-ivory-muted">
                  Aktif
                </span>
              </div>

              <h3 className="font-headline text-xl font-bold text-ivory mt-2">
                Currently Learning
              </h3>
              <p className="font-body text-xs text-ivory-muted leading-relaxed">
                Teknologi yang sedang intensif didalami untuk persiapan sertifikasi dan industri cloud (contoh nilai progres).
              </p>
            </div>

            {/* Progress Bars */}
            <div className="flex flex-col gap-5 my-6">
              {currentlyLearning.map((item) => (
                <div key={item.skill} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-ivory font-medium line-clamp-1">{item.skill}</span>
                    <span className="text-orange font-bold">{item.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-charcoal overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-orange rounded-full"
                    />
                  </div>
                  <span className="text-[10px] text-ivory-muted font-body leading-tight">
                    {item.note}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-border-dark bg-charcoal/50 p-3 text-center">
              <span className="font-mono text-[10px] text-ivory-muted">
                Semua indikator pembelajaran dievaluasi secara berkala
              </span>
            </div>
          </div>

          {/* Bento Item 3: Now → Next → Later Roadmap (12 Cols) */}
          <div className="lg:col-span-12 rounded-3xl border border-border-dark bg-surface p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border-dark">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-orange font-semibold">
                  DEVELOPMENT TIMELINE
                </span>
                <h3 className="font-headline text-xl sm:text-2xl font-bold text-ivory">
                  Now → Next → Later Roadmap
                </h3>
              </div>
              <span className="font-mono text-xs text-ivory-muted">
                Target Pembelajaran Terstruktur
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {learningRoadmap.map((stage) => {
                const isNow = stage.phase === "Now";
                return (
                  <div
                    key={stage.phase}
                    className={`flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                      isNow
                        ? "border-orange/60 bg-charcoal/80 shadow-[0_0_24px_rgba(255,113,56,0.1)]"
                        : "border-border-dark bg-charcoal/40"
                    }`}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                            isNow ? "bg-orange text-charcoal" : "bg-surface text-ivory-muted"
                          }`}
                        >
                          {stage.phase}
                        </span>
                        <span className="font-mono text-xs text-ivory-muted">
                          {stage.timeframe}
                        </span>
                      </div>

                      <h4 className="font-headline text-base font-bold text-ivory">
                        {stage.focus}
                      </h4>

                      <ul className="flex flex-col gap-2 pt-2 border-t border-border-dark">
                        {stage.items.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 font-body text-xs text-ivory-muted"
                          >
                            <span className="text-orange mt-0.5">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Two Marquee Rows of Tool Names (Opposite Directions) */}
        <div className="flex flex-col gap-4 pt-4 border-t border-border-dark">
          <div className="text-center font-mono text-[11px] uppercase tracking-widest text-ivory-muted mb-2">
            Tooling &amp; Infrastructure Ecosystem (Hover to pause)
          </div>

          {/* Row 1: Left */}
          <Marquee speed={30} direction="left" pauseOnHover>
            {toolsMarquee.row1.map((tool, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 rounded-full border border-border-dark bg-surface px-4 py-2 text-xs font-mono text-ivory hover:border-orange hover:text-orange transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                <span>{tool}</span>
              </div>
            ))}
          </Marquee>

          {/* Row 2: Right */}
          <Marquee speed={32} direction="right" pauseOnHover>
            {toolsMarquee.row2.map((tool, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 rounded-full border border-border-dark bg-surface px-4 py-2 text-xs font-mono text-ivory hover:border-orange hover:text-orange transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                <span>{tool}</span>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
