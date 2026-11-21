"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Terminal,
  Container,
  GitBranch,
  Code2,
  Cpu,
  Layers,
  ChevronLeft,
  ChevronRight,
  Workflow,
  Network,
  Globe,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function SkillsSection() {
  const { techStack, futureTargets } = portfolioData;
  const targetsTrackRef = useRef<HTMLDivElement>(null);

  const scrollTargets = (direction: number) => {
    if (targetsTrackRef.current) {
      targetsTrackRef.current.scrollBy({
        left: direction * 350,
        behavior: "smooth",
      });
    }
  };

  const getTechIcon = (iconType: string) => {
    switch (iconType) {
      case "terminal":
        return <Terminal className="h-7 w-7 text-[#4F8CFF]" />;
      case "container":
        return <Container className="h-7 w-7 text-[#4F8CFF]" />;
      case "git":
        return <GitBranch className="h-7 w-7 text-[#4F8CFF]" />;
      case "workflow":
        return <Workflow className="h-7 w-7 text-[#4F8CFF]" />;
      case "network":
        return <Network className="h-7 w-7 text-[#4F8CFF]" />;
      case "web":
        return <Globe className="h-7 w-7 text-[#4F8CFF]" />;
      case "react":
        return <Layers className="h-7 w-7 text-[#4F8CFF]" />;
      case "next":
        return (
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#292E36] font-headline text-xs font-bold text-[#F7F8FA]">
            N
          </span>
        );
      case "ts":
        return (
          <span className="flex h-7 w-7 items-center justify-center rounded bg-[#292E36] font-mono text-xs font-bold text-[#4F8CFF]">
            TS
          </span>
        );
      case "js":
        return (
          <span className="flex h-7 w-7 items-center justify-center rounded bg-[#292E36] font-mono text-xs font-bold text-[#FFD600]">
            JS
          </span>
        );
      case "python":
        return <Code2 className="h-7 w-7 text-[#4F8CFF]" />;
      default:
        return <Cpu className="h-7 w-7 text-[#4F8CFF]" />;
    }
  };

  return (
    <section
      id="skills"
      className="border-t border-[#2E333B] bg-[#191C20] py-20 text-[#F7F8FA] lg:py-24"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-20 px-6">
        {/* Part A: Technologies & Tooling */}
        <div className="flex flex-col gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-2 max-w-prose"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-[#4F8CFF]">
              05 / Skills &amp; Learning
            </span>
            <h2 className="font-headline text-3xl font-bold tracking-tight text-[#F7F8FA] sm:text-4xl lg:text-5xl">
              Technologies &amp; Tooling
            </h2>
            <p className="font-body text-base text-[#9CA3AF]">
              Teknologi yang aktif dipelajari, dipraktikkan, dan diimplementasikan dalam berbagai eksperimen rekayasa sistem.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="group flex flex-col items-center justify-center gap-3 rounded-lg border border-[#2E333B] bg-[#21252B] p-5 text-center transition-all duration-200 hover:border-[#4F8CFF] hover:shadow-[0_8px_20px_-8px_rgba(79,140,255,0.2)]"
              >
                <div className="transition-transform duration-200 group-hover:scale-110">
                  {getTechIcon(tech.iconType)}
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-body text-sm font-semibold text-[#F7F8FA]">
                    {tech.name}
                  </span>
                  {tech.badge && (
                    <span className="font-mono text-[10px] text-[#9CA3AF]">
                      {tech.badge}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part B: Future Targets & Vision */}
        <div className="flex flex-col gap-10 border-t border-[#2E333B] pt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#4F8CFF]">
                Vision &amp; Ambition
              </span>
              <h3 className="font-headline text-2xl font-bold tracking-tight text-[#F7F8FA] sm:text-3xl">
                Future Targets
              </h3>
              <p className="font-body text-sm text-[#9CA3AF] max-w-md">
                Target capaian dan komitmen pengembangan diri jangka panjang di dunia profesional dan personal.
              </p>
            </div>

            {/* Carousel Buttons */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => scrollTargets(-1)}
                aria-label="Geser target ke kiri"
                className="flex h-10 w-10 items-center justify-center rounded border border-[#2E333B] bg-[#21252B] text-[#F7F8FA] transition hover:border-[#4F8CFF] hover:text-[#4F8CFF]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollTargets(1)}
                aria-label="Geser target ke kanan"
                className="flex h-10 w-10 items-center justify-center rounded border border-[#2E333B] bg-[#21252B] text-[#F7F8FA] transition hover:border-[#4F8CFF] hover:text-[#4F8CFF]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Horizontal Slideable Track */}
          <div
            ref={targetsTrackRef}
            className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {futureTargets.map((target) => (
              <article
                key={target.id}
                className="snap-start shrink-0 w-[290px] sm:w-[340px] rounded-lg bg-[#21252B] border border-[#2E333B] p-6 flex flex-col justify-between gap-6 hover:border-[#4F8CFF] transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#4F8CFF]">
                    {target.code}
                  </span>
                  <span className="px-2.5 py-1 rounded-sm border border-[#2E333B] bg-[#191C20] font-mono text-[11px] text-[#9CA3AF]">
                    {target.category}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-headline text-lg font-bold text-[#F7F8FA]">
                    {target.title}
                  </h4>
                  <p className="font-body text-xs text-[#9CA3AF] leading-relaxed">
                    {target.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
