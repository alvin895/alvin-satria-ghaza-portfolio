"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Code2, Server, Laptop } from "lucide-react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolioData";

export default function ProjectsSection() {
  const { projects } = portfolioData;

  const getProjectIcon = (index: number) => {
    switch (index % 3) {
      case 0:
        return <Server className="h-10 w-10 text-[#52565E]" />;
      case 1:
        return <Laptop className="h-10 w-10 text-[#52565E]" />;
      default:
        return <Code2 className="h-10 w-10 text-[#52565E]" />;
    }
  };

  return (
    <section
      id="projects"
      className="border-t border-[#D3CDC0] bg-[#F5F2EB] py-20 text-[#191C20] lg:py-24"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-2 max-w-prose"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#52565E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4F8CFF]" />
            06 / Projects
          </span>
          <h2 className="font-headline text-3xl font-bold tracking-tight text-[#191C20] sm:text-4xl lg:text-5xl">
            Selected Projects
          </h2>
          <p className="font-body text-base text-[#52565E]">
            Eksplorasi rekayasa perangkat lunak, sistem monitoring, dan arsitektur infrastruktur yang telah dikerjakan.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {projects.map((proj, idx) => (
            <article
              key={proj.id}
              className="tilt-card flex flex-col justify-between h-full rounded-lg bg-[#EDE9DF] border border-[#D3CDC0] overflow-hidden hover:border-[#4F8CFF] shadow-sm"
            >
              <div>
                {/* Screenshot Placeholder / Image */}
                <div className="aspect-[16/10] bg-[#E4DFD3] border-b border-[#D3CDC0] flex flex-col items-center justify-center gap-2 p-6 text-center">
                  {proj.image ? (
                    <div className="relative h-full w-full overflow-hidden">
                      <Image
                        src={proj.image}
                        alt={proj.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <>
                      {getProjectIcon(idx)}
                      <span className="font-mono text-xs text-[#52565E]">
                        Project Screenshot Placeholder {idx + 1}
                      </span>
                    </>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-headline text-lg font-bold text-[#191C20]">
                      {proj.title}
                    </h3>
                    <p className="font-body text-xs text-[#52565E] leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-sm border border-[#D3CDC0] bg-[#F5F2EB] font-mono text-[11px] text-[#191C20]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Links */}
              <footer className="px-6 py-4 border-t border-[#D3CDC0] flex items-center justify-between text-xs font-mono">
                <a
                  href={proj.githubUrl || "https://github.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#191C20] hover:text-[#4F8CFF] transition-colors"
                >
                  <span>GitHub Repo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                {proj.demoUrl && (
                  <a
                    href={proj.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#52565E] hover:text-[#4F8CFF] transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
