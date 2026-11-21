"use client";

import { motion } from "framer-motion";
import { GraduationCap, School, Briefcase, Image as ImageIcon, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function EducationSection() {
  const { educationJourney, internship, activities } = portfolioData;

  return (
    <section
      id="education"
      className="border-t border-[#2E333B] bg-[#191C20] py-20 text-[#F7F8FA] lg:py-24"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-16 px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-2 max-w-prose"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-[#4F8CFF]">
            03 / Education &amp; Activities
          </span>
          <h2 className="font-headline text-3xl font-bold tracking-tight text-[#F7F8FA] sm:text-4xl lg:text-5xl">
            My Journey
          </h2>
          <p className="font-body text-base text-[#9CA3AF]">
            Alur perjalanan pendidikan, pengalaman magang, serta dokumentasi kegiatan yang membentuk fondasi rekayasa sistem saya.
          </p>
        </motion.div>

        {/* Central Flowchart Timeline */}
        <div className="relative">
          {/* Vertical Trunk Line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#2E333B] via-[#4F8CFF]/60 to-[#4F8CFF]"
          />
          <div
            aria-hidden="true"
            className="md:hidden absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-[#2E333B] via-[#4F8CFF]/60 to-[#4F8CFF]"
          />

          <div className="flex flex-col gap-10 md:gap-14">
            {educationJourney.map((stage, index) => {
              const isEven = index % 2 === 0; // 0 (SD: Left), 1 (SMP: Right), 2 (SMA: Left), 3 (PNP: Right)
              const isActive = stage.isActive;

              return (
                <div
                  key={stage.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-14 items-center pl-10 md:pl-0"
                >
                  {/* Flowchart Node / Pin */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1.5 md:left-1/2 md:-translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2 rounded-full ring-4 ring-[#191C20] z-10 transition-colors ${
                      isActive
                        ? "h-4 w-4 bg-[#4F8CFF] shadow-[0_0_12px_#4F8CFF]"
                        : "h-3.5 w-3.5 bg-[#191C20] border-2 border-[#9CA3AF]"
                    }`}
                  />

                  {/* Branch Connectors */}
                  {/* Mobile connector */}
                  <span
                    aria-hidden="true"
                    className={`md:hidden absolute left-4 top-9 w-6 h-px ${
                      isActive ? "bg-[#4F8CFF]" : "bg-[#2E333B]"
                    }`}
                  />
                  {/* Desktop connector */}
                  <span
                    aria-hidden="true"
                    className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-px ${
                      isEven ? "right-1/2 w-7" : "left-1/2 w-7"
                    } ${isActive ? "bg-[#4F8CFF]" : "bg-[#2E333B]"}`}
                  />

                  {/* Stage Card */}
                  <div
                    className={`${
                      isEven
                        ? "md:col-start-1 md:text-left"
                        : "md:col-start-2 md:order-2"
                    }`}
                  >
                    <article
                      className={`overflow-hidden rounded-lg bg-[#21252B] border transition-colors ${
                        isActive
                          ? "border-[#4F8CFF] shadow-[0_0_24px_rgba(79,140,255,0.12)]"
                          : "border-[#2E333B] hover:border-[#4F8CFF]/80"
                      }`}
                    >
                      {/* Photo Placeholder / Banner */}
                      <div className="aspect-[16/9] bg-[#292E36] border-b border-[#2E333B] flex flex-col items-center justify-center gap-2 p-4 text-center">
                        {isActive ? (
                          <GraduationCap className="h-8 w-8 text-[#4F8CFF]" />
                        ) : (
                          <School className="h-8 w-8 text-[#9CA3AF]" />
                        )}
                        <span className="font-mono text-xs text-[#9CA3AF]">
                          Foto Sekolah / Kampus Placeholder • {stage.title}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-xs font-semibold ${
                              isActive ? "text-[#4F8CFF]" : "text-[#4F8CFF]"
                            }`}
                          >
                            {stage.stageCode}
                          </span>
                          <span className="font-mono text-xs text-[#9CA3AF]">
                            {stage.period}
                          </span>
                        </div>
                        <h3 className="font-headline text-lg font-bold text-[#F7F8FA]">
                          {stage.title}
                        </h3>
                        <p className="font-body text-sm font-medium text-[#9CA3AF]">
                          {stage.institution}
                        </p>
                      </div>
                    </article>
                  </div>

                  {/* Context Marker Label on Opposite Column */}
                  <div
                    className={`hidden md:flex flex-col gap-1 ${
                      isEven
                        ? "md:col-start-2 md:items-start md:pl-4 text-left"
                        : "md:col-start-1 md:order-1 md:items-end md:pr-4 text-right"
                    }`}
                  >
                    <span className="font-mono text-xs uppercase tracking-widest text-[#4F8CFF]">
                      {stage.subtitle}
                    </span>
                    <p className="font-body text-xs text-[#9CA3AF] max-w-xs">
                      {stage.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Internship & Activities Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-[#2E333B]">
          {/* Internship Card */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="font-headline text-xl font-bold text-[#F7F8FA] flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-[#4F8CFF]" />
              <span>Internship</span>
            </h3>
            <div className="rounded-lg bg-[#21252B] border border-[#2E333B] p-6 flex flex-col gap-2.5">
              <span className="font-mono text-xs text-[#4F8CFF]">
                {internship.period}
              </span>
              <h4 className="font-headline text-base font-semibold text-[#F7F8FA]">
                {internship.title}
              </h4>
              <p className="font-body text-xs text-[#9CA3AF]">
                {internship.companyOrOrganization}
              </p>
              <p className="font-body text-xs text-[#9CA3AF] leading-relaxed pt-2 border-t border-[#2E333B]">
                {internship.description}
              </p>
            </div>
          </div>

          {/* Activities Gallery */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <h3 className="font-headline text-xl font-bold text-[#F7F8FA] flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#4F8CFF]" />
              <span>Activities Gallery</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {activities.map((act) => (
                <article
                  key={act.id}
                  className="rounded-lg bg-[#21252B] border border-[#2E333B] overflow-hidden flex flex-col hover:border-[#4F8CFF]/80 transition-colors"
                >
                  <div className="aspect-[4/3] bg-[#292E36] border-b border-[#2E333B] flex flex-col items-center justify-center gap-1.5 p-4 text-center">
                    <ImageIcon className="h-6 w-6 text-[#9CA3AF]" />
                    <span className="font-mono text-xs text-[#9CA3AF]">
                      Activity Photo
                    </span>
                  </div>
                  <div className="p-4 flex flex-col gap-1.5 flex-1 justify-between">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-xs text-[#4F8CFF]">
                        {act.date}
                      </span>
                      <h4 className="font-headline text-sm font-semibold text-[#F7F8FA]">
                        {act.title}
                      </h4>
                    </div>
                    <p className="font-body text-xs text-[#9CA3AF] leading-relaxed">
                      {act.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
