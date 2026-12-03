"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { heroPhotos } from "@/data/portfolioData";
import { EASING } from "@/lib/motion";
import { useLanguage } from "@/i18n/LanguageProvider";

function waitForImageDecode(src: string): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    const image = new window.Image();
    const decode = () => {
      if (typeof image.decode !== "function") {
        finish();
        return;
      }
      void image.decode().then(finish, finish);
    };

    image.onload = decode;
    image.onerror = finish;
    image.src = src;
    if (image.complete) decode();
  });
}

function SignatureMark({ reducedMotion, label }: { reducedMotion: boolean; label: string }) {
  const drawTransition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.9, ease: "easeInOut" as const };

  return (
    <motion.div
      role="img"
      aria-label={label}
      className="flex h-[92px] w-32 items-center justify-center sm:h-28 sm:w-40"
    >
      <svg
        viewBox="0 0 120 90"
        className="h-full w-full overflow-visible"
        fill="none"
        style={{ filter: "drop-shadow(0 0 12px rgba(229,72,77,0.42))" }}
      >
        <motion.path
          d="M12 72C22 56 38 24 49 12C52 9 55 15 58 24C64 42 71 65 77 73C80 78 83 72 87 62C92 48 98 31 94 27C90 23 84 29 81 38C77 50 84 56 93 51C101 47 106 37 110 26"
          stroke="#E5484D"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.7"
          initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 1 : 0.75 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { ...drawTransition, delay: reducedMotion ? 0 : 0.08 },
            opacity: { duration: reducedMotion ? 0 : 0.2 },
          }}
        />
        <motion.path
          d="M35 48C47 45 60 41 73 39"
          stroke="#E5484D"
          strokeLinecap="round"
          strokeWidth="2.3"
          initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 1 : 0.7 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { ...drawTransition, delay: reducedMotion ? 0 : 0.42 },
            opacity: { duration: reducedMotion ? 0 : 0.2 },
          }}
        />
        <motion.path
          d="M7 79C31 82 58 78 77 71C91 66 104 57 113 47"
          stroke="#E5484D"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 1 : 0.55 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{
            pathLength: { ...drawTransition, delay: reducedMotion ? 0 : 0.58 },
            opacity: { duration: reducedMotion ? 0 : 0.2 },
          }}
        />
      </svg>
    </motion.div>
  );
}

export default function IntroLoader() {
  const { t } = useLanguage();
  const [isFinished, setIsFinished] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);
  const [shouldReduceMotion, setShouldReduceMotion] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressLabelRef = useRef<HTMLSpanElement>(null);
  const progressTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const minDuration = reducedMotion ? 240 : 2000;
    const maxDuration = reducedMotion ? 500 : 2200;
    const startedAt = performance.now();
    let currentProgress = 0;
    let finishRequested = false;
    let active = true;
    let loadListener: (() => void) | null = null;
    let completionTimer: number | undefined;

    const pageLoad =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            loadListener = () => resolve();
            window.addEventListener("load", loadListener, { once: true });
          });
    const resourcesReady = Promise.all([
      document.fonts.ready.catch(() => undefined),
      waitForImageDecode(heroPhotos.now),
      waitForImageDecode(heroPhotos.child),
      pageLoad,
    ]);

    setShouldReduceMotion(reducedMotion);

    const renderProgress = (nextProgress: number) => {
      if (!progressBarRef.current) return;
      progressBarRef.current.style.transform = `scaleX(${nextProgress / 100})`;
      if (progressLabelRef.current) progressLabelRef.current.textContent = `${nextProgress}%`;
      if (progressTrackRef.current) {
        progressTrackRef.current.setAttribute("aria-valuenow", String(nextProgress));
      }
    };
    renderProgress(0);

    const progressInterval = window.setInterval(() => {
      const elapsedProgress = Math.min(
        95,
        Math.floor(((performance.now() - startedAt) / minDuration) * 95)
      );
      const target = finishRequested ? 100 : elapsedProgress;

      if (currentProgress >= target) return;
      currentProgress = Math.min(
        target,
        currentProgress + Math.max(1, Math.ceil((target - currentProgress) * 0.14))
      );
      renderProgress(currentProgress);

      if (currentProgress === 100) {
        window.clearInterval(progressInterval);
        completionTimer = window.setTimeout(() => {
          if (active) setIsFinished(true);
        }, 100);
      }
    }, 50);

    const minDurationTimer = window.setTimeout(() => {
      void resourcesReady.then(() => {
        if (!active) return;
        finishRequested = true;
        window.clearTimeout(maxDurationTimer);
      });
    }, minDuration);

    const maxDurationTimer = window.setTimeout(() => {
      finishRequested = true;
    }, maxDuration);

    return () => {
      active = false;
      if (loadListener) window.removeEventListener("load", loadListener);
      window.clearInterval(progressInterval);
      window.clearTimeout(minDurationTimer);
      window.clearTimeout(maxDurationTimer);
      if (completionTimer !== undefined) window.clearTimeout(completionTimer);
    };
  }, []);

  useEffect(() => {
    if (!isFinished) {
      document.documentElement.dataset.introReady = "false";
    }
  }, [isFinished]);

  const handleExitComplete = () => {
    document.documentElement.dataset.introReady = "true";
    window.dispatchEvent(new Event("portfolio:intro-complete"));
  };

  return (
    <>
      <span
        aria-hidden="true"
        hidden
        data-intro-loader-gate
        data-ready={isFinished ? "true" : "false"}
      />
      <AnimatePresence onExitComplete={handleExitComplete}>
        {shouldRender && !isFinished && (
          <motion.div
            key="intro-curtain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            exit={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : -16,
              transition: {
                duration: shouldReduceMotion ? 0 : 0.2,
                ease: EASING,
              },
            }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal px-6 text-ivory"
            aria-live="polite"
          >
            <div className="flex w-full max-w-sm flex-col items-center gap-4 text-center">
              <SignatureMark reducedMotion={shouldReduceMotion} label={t.intro.signature} />

              <div className="flex flex-col items-center gap-2 pt-2">
                <span className="font-body text-sm text-ivory/70">
                  {t.intro.welcome}
                </span>
              </div>

              <div className="flex flex-col items-center gap-3 pt-1">
                <div
                  ref={progressTrackRef}
                  role="progressbar"
                  aria-label={t.intro.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={0}
                  className="h-1 w-52 overflow-hidden rounded-full bg-surface-raised"
                >
                  <div
                    ref={progressBarRef}
                    className={`h-full origin-left bg-[#E5484D] ${
                      shouldReduceMotion
                        ? ""
                        : "transition-transform duration-75 ease-out"
                    }`}
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>

                <span ref={progressLabelRef} className="font-mono text-xs font-semibold tabular-nums text-[#E5484D]">
                  0%
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
