"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { EASING } from "@/lib/motion";

export default function IntroLoader() {
  const [progress, setProgress] = useState(1);
  const [isFinished, setIsFinished] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    let hasSeenBefore = false;
    try {
      const hasLoaded = sessionStorage.getItem("alsagh_intro_seen");
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (hasLoaded || prefersReducedMotion) {
        hasSeenBefore = true;
      }
    } catch {
      hasSeenBefore = true;
    }

    if (hasSeenBefore) {
      const timer = setTimeout(() => setIsFinished(true), 0);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => setShouldRender(true), 0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFinished(true);
            try {
              sessionStorage.setItem("alsagh_intro_seen", "true");
            } catch {
              // ignore
            }
          }, 350);
          return 100;
        }
        return prev + 4;
      });
    }, 45);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  if (!shouldRender || isFinished) return null;

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="intro-curtain"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: {
              duration: 0.85,
              ease: EASING,
            },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal px-6 text-ivory"
          aria-live="polite"
        >
          <div className="flex w-full max-w-sm flex-col items-center gap-4 text-center">
            {/* Monogram & Title */}
            <div className="flex flex-col items-center gap-1">
              <span className="font-headline text-3xl font-bold tracking-tight text-ivory sm:text-4xl">
                Alvin <span className="font-serif italic font-normal text-orange">Satria</span> Ghaza
              </span>
              <span className="font-mono text-xs tracking-widest text-ivory-muted uppercase">
                {portfolioData.personalInfo.brandMonogram} • PORTFOLIO LOADING
              </span>
            </div>

            {/* Orange Progress Bar */}
            <div className="mt-2 h-1 w-52 overflow-hidden rounded-full bg-surface-raised">
              <div
                className="h-full bg-orange transition-all duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="font-mono text-xs font-semibold text-orange">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
