"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";

export default function IntroLoader() {
  const [progress, setProgress] = useState(1);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Periksa apakah animasi sudah pernah dijalankan pada sesi ini
    const hasLoaded = sessionStorage.getItem("alsagh_intro_seen");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (hasLoaded || prefersReducedMotion) {
      const timer = setTimeout(() => {
        setIsFinished(true);
      }, 0);
      return () => clearTimeout(timer);
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFinished(true);
            sessionStorage.setItem("alsagh_intro_seen", "true");
          }, 250);
          return 100;
        }
        return prev + 3;
      });
    }, 25);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#191C20] px-6 text-[#F7F8FA]"
          aria-live="polite"
        >
          <div className="flex w-full max-w-xs flex-col items-center gap-3 text-center">
            <span className="font-headline text-3xl font-bold tracking-tight text-[#F7F8FA] sm:text-4xl">
              {portfolioData.personalInfo.brandMonogram}
            </span>
            <span className="font-mono text-xs tracking-widest text-[#9CA3AF] uppercase">
              Portfolio Loading
            </span>

            {/* Progress bar container */}
            <div className="mt-2 h-1 w-48 overflow-hidden rounded-full bg-[#2E333B]">
              <div
                className="h-full bg-[#4F8CFF] transition-all duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="mt-1 font-mono text-xs font-semibold text-[#4F8CFF]">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
