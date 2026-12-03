"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HorizontalCarouselProps {
  children: ReactNode;
  label: string;
  previousLabel: string;
  nextLabel: string;
  reducedMotion: boolean;
  rtl?: boolean;
}

export default function HorizontalCarousel({
  children,
  label,
  previousLabel,
  nextLabel,
  reducedMotion,
  rtl = false,
}: HorizontalCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    pointerId: -1,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const scroll = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const firstItem = track.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = (firstItem?.getBoundingClientRect().width ?? 320) + gap;
    track.scrollBy({
      left: direction * (rtl ? -1 : 1) * step,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.pointerType !== "mouse" && event.pointerType !== "pen") || event.button !== 0) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: event.currentTarget.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== event.pointerId) return;

    const distance = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(distance) < 6) return;

    drag.moved = true;
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    event.currentTarget.scrollLeft = drag.startScrollLeft - distance;
    event.preventDefault();
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const track = event.currentTarget;
    if (dragRef.current.pointerId !== event.pointerId) return;
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
    dragRef.current.pointerId = -1;
  };

  return (
    <div className="min-w-0">
      <div className="mb-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label={previousLabel}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory transition-colors hover:border-[#E5484D] hover:text-[#E5484D]"
        >
          <ChevronLeft className={`h-4 w-4 ${rtl ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label={nextLabel}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory transition-colors hover:border-[#E5484D] hover:text-[#E5484D]"
        >
          <ChevronRight className={`h-4 w-4 ${rtl ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
      </div>
      <div
        ref={trackRef}
        dir="ltr"
        role="region"
        aria-label={label}
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onClickCapture={(event) => {
          if (!dragRef.current.moved) return;
          event.preventDefault();
          event.stopPropagation();
          dragRef.current.moved = false;
        }}
        onDragStart={(event) => event.preventDefault()}
        className={`flex min-w-0 snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-4 touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          reducedMotion ? "scroll-auto" : "scroll-smooth"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
