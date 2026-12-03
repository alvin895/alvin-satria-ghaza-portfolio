"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import JourneyImage from "./JourneyImage";
import type { JourneyGalleryItem } from "./types";

interface JourneyLightboxProps {
  item: JourneyGalleryItem;
  index: number;
  total: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  imageFit?: "contain" | "adaptive";
  minimal?: boolean;
}

export default function JourneyLightbox({
  item,
  index,
  total,
  onClose,
  onPrevious,
  onNext,
  imageFit = "contain",
  minimal = false,
}: JourneyLightboxProps) {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [imageDirection, setImageDirection] = useState(0);

  useEffect(() => {
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setImageDirection(-1);
        onPrevious();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setImageDirection(1);
        onNext();
      } else if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [onClose, onNext, onPrevious]);

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches[0];
    if (touchStartX.current === null || !touch) return;
    const distance = touch.clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) < 48) return;

    if (distance > 0) {
      setImageDirection(-1);
      onPrevious();
    } else {
      setImageDirection(1);
      onNext();
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (touch) touchStartX.current = touch.clientX;
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="journey-lightbox-title"
      dir={language === "ar" ? "rtl" : "ltr"}
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#08090D]/90 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.99 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-border-dark bg-surface p-4 text-ivory shadow-2xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={`flex items-start justify-between gap-4 ${minimal ? "" : "mb-4"}`}>
          <div className="min-w-0">
            {!minimal && (
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E5484D]">
                {item.category}
              </p>
            )}
            <h2
              id="journey-lightbox-title"
              className={
                minimal
                  ? "sr-only"
                  : "mt-1 font-headline text-lg font-semibold leading-snug sm:text-xl"
              }
            >
              {item.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.journey.gallery.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-dark bg-[#10141D] text-ivory transition-colors hover:border-[#E5484D] focus-visible:outline-2 focus-visible:outline-[#E5484D]"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <div
          className={`relative overflow-hidden rounded-xl border border-[#E5484D]/15 bg-[#10141D] ${
          minimal
            ? "aspect-[4/3] max-h-[62vh]"
            : `${imageFit === "adaptive" ? "aspect-[16/9]" : "aspect-[4/3]"} max-h-[58vh]`
        }`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence initial={false} mode="wait" custom={imageDirection}>
            <motion.div
              key={item.src}
              custom={imageDirection}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, x: imageDirection * 14, scale: 0.99 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, x: imageDirection * -10, scale: 0.99 }
              }
              transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <JourneyImage
                src={item.src}
                alt={item.title}
                sizes="(max-width: 768px) 96vw, 900px"
                fit={minimal ? "contain" : imageFit}
              />
            </motion.div>
          </AnimatePresence>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => {
                  setImageDirection(-1);
                  onPrevious();
                }}
                aria-label={t.journey.gallery.previous}
                className="absolute start-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#08090D]/75 text-ivory backdrop-blur-sm transition-colors hover:border-[#E5484D] focus-visible:outline-2 focus-visible:outline-[#E5484D]"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setImageDirection(1);
                  onNext();
                }}
                aria-label={t.journey.gallery.next}
                className="absolute end-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#08090D]/75 text-ivory backdrop-blur-sm transition-colors hover:border-[#E5484D] focus-visible:outline-2 focus-visible:outline-[#E5484D]"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5 rtl:rotate-180" />
              </button>
            </>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-border-dark pb-4 font-mono text-[11px] text-ivory-muted">
          {!minimal && <span>{item.date}</span>}
          <span className={minimal ? "mx-auto" : ""}>
            {index + 1} / {total}
          </span>
        </div>
        {!minimal && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {item.location && (
            <p className="text-xs leading-relaxed text-ivory-muted sm:col-span-2">
              <span className="font-semibold text-ivory">{t.journey.labels.location}:</span>{" "}
              {item.location}
            </p>
          )}
          {item.description && (
            <p className="text-sm leading-relaxed text-ivory-muted sm:col-span-2">
              {item.description}
            </p>
          )}
          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 sm:col-span-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border-dark bg-[#10141D] px-2.5 py-1 font-mono text-[10px] text-ivory-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        )}
      </motion.div>
    </motion.div>
  );
}
