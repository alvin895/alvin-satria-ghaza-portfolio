"use client";

import { motion } from "framer-motion";
import { Camera, Award, Building2, BookOpen, Layers } from "lucide-react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolioData";

export default function AboutSection() {
  const { personalInfo } = portfolioData;

  return (
    <section
      id="about"
      className="border-t border-[#D3CDC0] bg-[#F5F2EB] py-20 text-[#191C20] lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Secondary Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="mx-auto flex aspect-[4/5] w-full max-w-[400px] flex-col justify-between rounded-lg border border-[#D3CDC0] bg-[#EDE9DF] p-6 lg:mx-0 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#52565E]">
                  PORTRAIT_02 • EDITORIAL
                </span>
                <Camera className="h-4 w-4 text-[#4F8CFF]" />
              </div>

              {personalInfo.secondaryPortraitUrl ? (
                <div className="relative my-auto h-[65%] w-full overflow-hidden rounded-md border border-[#D3CDC0]">
                  <Image
                    src={personalInfo.secondaryPortraitUrl}
                    alt={`${personalInfo.fullName} portrait`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="my-auto flex flex-col items-center justify-center gap-3 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-md border border-[#D3CDC0] bg-[#E4DFD3] text-[#52565E]">
                    <Award className="h-10 w-10 stroke-[1.25]" />
                  </div>
                  <p className="font-headline text-base font-semibold text-[#191C20]">
                    Secondary Portrait Placeholder
                  </p>
                  <p className="font-body text-xs text-[#52565E] max-w-xs">
                    Gunakan foto yang berbeda dari bagian Hero (misal: kegiatan kampus atau workshop).
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-[#D3CDC0] pt-4 font-mono text-xs text-[#52565E]">
                <span>POLITEKNIK NEGERI PADANG</span>
                <span>TI</span>
              </div>
            </div>
          </motion.div>

          {/* Biography & Compact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            <div className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#52565E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4F8CFF]" />
                02 / Profile
              </span>
              <h2 className="font-headline text-3xl font-bold tracking-tight text-[#191C20] sm:text-4xl lg:text-5xl">
                About Me
              </h2>
            </div>

            <div className="flex flex-col gap-4 font-body text-base sm:text-lg leading-relaxed text-[#191C20]">
              {personalInfo.bioParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={index === 0 ? "text-[#191C20]" : "text-[#52565E]"}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-[#D3CDC0] pt-6 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <Building2 className="h-5 w-5 text-[#4F8CFF] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-xs uppercase text-[#52565E]">
                    Institution
                  </span>
                  <span className="font-body text-sm font-semibold text-[#191C20]">
                    {personalInfo.institution}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <BookOpen className="h-5 w-5 text-[#4F8CFF] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-xs uppercase text-[#52565E]">
                    Program
                  </span>
                  <span className="font-body text-sm font-semibold text-[#191C20]">
                    {personalInfo.studyProgram}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Layers className="h-5 w-5 text-[#4F8CFF] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-xs uppercase text-[#52565E]">
                    Interest
                  </span>
                  <span className="font-body text-sm font-semibold text-[#191C20]">
                    {personalInfo.interest}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
