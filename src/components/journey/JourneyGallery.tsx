"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import Reveal from "@/components/motion/Reveal";
import JourneyImage from "./JourneyImage";
import JourneyLightbox from "./JourneyLightbox";
import type { JourneyGalleryItem } from "./types";

interface JourneyGalleryProps {
  items: JourneyGalleryItem[];
  label: string;
  layout?: "carousel" | "grid";
  variant?: "photo" | "activity";
  compact?: boolean;
  imageFit?: "contain" | "adaptive";
}

interface DragState {
  active: boolean;
  pointerId: number;
  startX: number;
  startScrollLeft: number;
  moved: boolean;
}

export default function JourneyGallery({
  items,
  label,
  layout = "carousel",
  variant = "photo",
  compact = false,
  imageFit = "contain",
}: JourneyGalleryProps) {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState>({
    active: false,
    pointerId: -1,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });
  const didDragRef = useRef(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);
  const showPrevious = useCallback(() => {
    setSelectedIndex((current) =>
      current === null ? null : (current - 1 + items.length) % items.length
    );
  }, [items.length]);
  const showNext = useCallback(() => {
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % items.length
    );
  }, [items.length]);

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * Math.max(track.clientWidth * 0.75, 240),
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    didDragRef.current = false;
    if (event.pointerType !== "mouse") return;
    const track = event.currentTarget;
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;
    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 5) drag.moved = true;
    if (!drag.moved) return;
    event.preventDefault();
    event.currentTarget.scrollLeft = drag.startScrollLeft - distance;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;
    drag.active = false;
    didDragRef.current = drag.moved;
  };

  const selectedItem =
    selectedIndex === null ? null : items[selectedIndex] ?? null;
  const isCarousel = layout === "carousel";
  const isActivityLayout = variant === "activity";

  return (
    <>
      <div className="relative min-w-0 max-w-full">
        <div
          ref={trackRef}
          dir="ltr"
          role="region"
          aria-label={label}
          className={
            isCarousel
              ? "flex w-full min-w-0 max-w-full snap-x snap-mandatory touch-pan-x select-none gap-4 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              : isActivityLayout
                ? "grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "grid grid-cols-1 items-stretch gap-4 min-[375px]:grid-cols-2 lg:grid-cols-3"
          }
          onPointerDown={isCarousel ? handlePointerDown : undefined}
          onPointerMove={isCarousel ? handlePointerMove : undefined}
          onPointerUp={isCarousel ? handlePointerUp : undefined}
          onPointerCancel={isCarousel ? handlePointerUp : undefined}
        >
          {items.map((item, index) => (
            <Reveal
              key={`${item.src}-${index}`}
              delay={Math.min(index * 0.035, 0.22)}
              className={
                isCarousel
                  ? compact
                    ? "w-[min(70vw,11.5rem)] shrink-0 snap-start sm:w-[11.5rem]"
                    : "w-[min(78vw,19rem)] shrink-0 snap-start sm:w-[18rem]"
                  : "h-full min-w-0"
              }
            >
              <button
                type="button"
                onClick={(event) => {
                  if (isCarousel && didDragRef.current) {
                    didDragRef.current = false;
                    event.preventDefault();
                    return;
                  }
                  setSelectedIndex(index);
                }}
                aria-label={`${t.journey.gallery.openPhoto}: ${item.title}`}
                className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5484D] ${
                  isActivityLayout
                    ? "border-[#E5484D]/15 bg-surface/60 shadow-[0_8px_24px_rgba(0,0,0,0.25)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E5484D]/60 hover:shadow-[0_16px_38px_rgba(229,72,77,0.12)]"
                    : "border-[#E5484D]/20 bg-surface/70 shadow-[0_10px_30px_rgba(0,0,0,0.28)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E5484D]/70 hover:shadow-[0_16px_38px_rgba(229,72,77,0.14)]"
                }`}
              >
                <span
                  className={`relative block overflow-hidden bg-[#10141D] ${
                    isActivityLayout ? "aspect-[4/3]" : "aspect-[16/9]"
                  }`}
                >
                  <span
                    className={
                      isActivityLayout
                        ? "block h-full w-full transition-transform duration-500 group-hover:scale-[1.04]"
                        : "block h-full w-full"
                    }
                  >
                    <JourneyImage
                      src={item.src}
                      alt={item.title}
                      fit={imageFit}
                      sizes={
                        isCarousel
                          ? compact
                            ? "(max-width: 640px) 70vw, 184px"
                            : "(max-width: 640px) 78vw, 288px"
                          : isActivityLayout
                            ? "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                            : "(max-width: 374px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      }
                    />
                  </span>
                </span>
                {!isActivityLayout && (
                  <span
                    dir={language === "ar" ? "rtl" : "ltr"}
                    className="flex min-h-[6.25rem] flex-1 flex-col gap-2 p-4"
                  >
                    <span className="font-headline text-sm font-semibold leading-snug text-ivory">
                      {item.title}
                    </span>
                    <span className="mt-auto flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-ivory-muted">
                      <span className="text-[#E5484D]">{item.category}</span>
                      <span>{item.date}</span>
                    </span>
                  </span>
                )}
              </button>
            </Reveal>
          ))}
        </div>

        {isCarousel && items.length > 1 && (
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label={t.journey.gallery.previous}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory transition-colors hover:border-[#E5484D] focus-visible:outline-2 focus-visible:outline-[#E5484D]"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label={t.journey.gallery.next}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory transition-colors hover:border-[#E5484D] focus-visible:outline-2 focus-visible:outline-[#E5484D]"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <JourneyLightbox
            item={selectedItem}
            index={selectedIndex}
            total={items.length}
            onClose={closeLightbox}
            onPrevious={showPrevious}
            onNext={showNext}
            imageFit={imageFit}
            minimal={isActivityLayout}
          />
        )}
      </AnimatePresence>
    </>
  );
}
