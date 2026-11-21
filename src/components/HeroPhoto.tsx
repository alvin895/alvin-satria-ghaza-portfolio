"use client";

import { useState, useEffect, useRef, MouseEvent } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { RefreshCw, Sparkles, User, Baby } from "lucide-react";
import { heroPhotos } from "@/data/portfolioData";
import { EASING } from "@/lib/motion";

export default function HeroPhoto() {
  const [isChildhood, setIsChildhood] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [nowError, setNowError] = useState(false);
  const [childError, setChildError] = useState(false);

  const containerRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Detect touch device
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTouch("ontouchstart" in window || navigator.maxTouchPoints > 0);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Preload childhood photo when idle or on hover
  useEffect(() => {
    if (typeof window === "undefined" || !heroPhotos.child) return;

    const preload = () => {
      const img = new window.Image();
      img.src = heroPhotos.child;
    };

    if ("requestIdleCallback" in window) {
      const id = (window as unknown as { requestIdleCallback: (cb: () => void) => number }).requestIdleCallback(preload);
      return () => {
        if ("cancelIdleCallback" in window) {
          (window as unknown as { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(id);
        }
      };
    } else {
      const timer = setTimeout(preload, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  // 3D tilt tracking for desktop
  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (shouldReduceMotion || isTouch || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleToggle = () => {
    setIsChildhood((prev) => !prev);
    if (!hasInteracted) setHasInteracted(true);
  };

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Blurred Orange Radial Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 rounded-full bg-orange/15 blur-3xl"
      />

      {/* Floating Chips */}
      {/* Chip 1: Top Left */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6, ease: EASING }}
        className="pointer-events-none absolute -top-4 -left-4 z-20 hidden sm:flex items-center gap-1.5 rounded-full border border-border-dark bg-surface/90 px-3.5 py-1.5 font-mono text-[11px] text-ivory shadow-lg backdrop-blur-md"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-orange" />
        <span>DevOps &amp; Linux</span>
      </motion.div>

      {/* Chip 2: Bottom Right */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.6, ease: EASING }}
        className="pointer-events-none absolute -bottom-3 -right-3 z-20 hidden sm:flex items-center gap-1.5 rounded-full border border-border-dark bg-surface/90 px-3.5 py-1.5 font-mono text-[11px] text-ivory shadow-lg backdrop-blur-md"
      >
        <Sparkles className="h-3 w-3 text-orange" />
        <span>Padang, ID</span>
      </motion.div>

      {/* Interactive Photo Button Frame */}
      <button
        ref={containerRef}
        type="button"
        onClick={handleToggle}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-pressed={isChildhood}
        aria-label={
          isChildhood
            ? "Show current photo of Alvin Satria Ghaza"
            : "Show childhood photo of Alvin Satria Ghaza"
        }
        className="group relative cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal rounded-[36px]"
      >
        {/* Thin Orange Offset Outline Behind */}
        <div
          aria-hidden="true"
          className="absolute -inset-2.5 rounded-[42px] border border-orange/40 transition-transform duration-300 group-hover:scale-[1.02] group-hover:border-orange/70"
        />

        {/* 3D Card Flip Perspective Container */}
        <div
          className="relative h-[430px] w-[310px] sm:h-[480px] sm:w-[350px] transition-transform"
          style={{
            perspective: 1200,
            transform:
              !shouldReduceMotion && !isTouch && isHovered
                ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
                : "none",
            transition: "transform 250ms ease-out",
          }}
        >
          {/* Card Inner with 3D Flip */}
          <motion.div
            animate={{
              rotateY: isChildhood ? 180 : 0,
              scale: isHovered && !shouldReduceMotion ? 1.01 : 1,
            }}
            transition={{
              duration: shouldReduceMotion ? 0.3 : 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative h-full w-full rounded-[36px] overflow-hidden bg-surface border border-border-dark shadow-2xl"
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            {/* FRONT FACE: Current Adult Photo (NOW) */}
            <div
              className="absolute inset-0 h-full w-full rounded-[36px] overflow-hidden"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >
              {!nowError && heroPhotos.now ? (
                <Image
                  src={heroPhotos.now}
                  alt="Alvin Satria Ghaza, current photo"
                  fill
                  priority
                  sizes="(max-width: 640px) 310px, 350px"
                  className="object-cover"
                  onError={() => setNowError(true)}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-between p-7 text-center bg-gradient-to-b from-surface to-surface-raised">
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-orange uppercase tracking-wider">
                      STATUS: ACTIVE
                    </span>
                    <User className="h-4 w-4 text-orange" />
                  </div>

                  <div className="flex flex-col items-center gap-3">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border border-orange/30 bg-surface-raised shadow-[0_0_24px_rgba(255,113,56,0.12)] text-orange">
                      <User className="h-12 w-12 stroke-[1.25]" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="font-headline text-base font-bold text-ivory">
                        PROFILE PHOTO (NOW)
                      </p>
                      <p className="font-body text-xs text-ivory-muted max-w-[200px]">
                        Letakkan foto dewasa di <code className="text-orange text-[10px]">/public/photos/alvin-now.jpg</code>
                      </p>
                    </div>
                  </div>

                  <div className="w-full rounded-full border border-border-dark bg-charcoal/50 py-1.5 font-mono text-[10px] text-ivory-muted">
                    ALVIN SATRIA GHAZA
                  </div>
                </div>
              )}

              {/* State Chip "NOW" */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-1 rounded-full border border-border-dark bg-charcoal/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-orange backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-orange animate-pulse" />
                <span>NOW</span>
              </div>
            </div>

            {/* BACK FACE: Childhood Photo (THEN) */}
            <div
              className="absolute inset-0 h-full w-full rounded-[36px] overflow-hidden bg-surface"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              {!childError && heroPhotos.child ? (
                <Image
                  src={heroPhotos.child}
                  alt="Alvin Satria Ghaza, childhood photo"
                  fill
                  sizes="(max-width: 640px) 310px, 350px"
                  className="object-cover"
                  onError={() => setChildError(true)}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-between p-7 text-center bg-gradient-to-b from-surface to-surface-raised">
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-orange uppercase tracking-wider">
                      STAGE: FOUNDATION
                    </span>
                    <Baby className="h-4 w-4 text-orange" />
                  </div>

                  <div className="flex flex-col items-center gap-3">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border border-orange/30 bg-surface-raised shadow-[0_0_24px_rgba(255,113,56,0.12)] text-orange">
                      <Baby className="h-12 w-12 stroke-[1.25]" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="font-headline text-base font-bold text-ivory">
                        CHILDHOOD PHOTO (THEN)
                      </p>
                      <p className="font-body text-xs text-ivory-muted max-w-[200px]">
                        Letakkan foto masa kecil di <code className="text-orange text-[10px]">/public/photos/alvin-child.jpg</code>
                      </p>
                    </div>
                  </div>

                  <div className="w-full rounded-full border border-border-dark bg-charcoal/50 py-1.5 font-mono text-[10px] text-ivory-muted">
                    LITTLE ALVIN
                  </div>
                </div>
              )}

              {/* State Chip "THEN" */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-1 rounded-full border border-border-dark bg-charcoal/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-orange backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-orange animate-pulse" />
                <span>THEN</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Corner Flip Indicator Icon */}
        <div
          aria-hidden="true"
          className="absolute bottom-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-border-dark bg-charcoal/80 text-orange backdrop-blur-sm transition-transform duration-300 group-hover:rotate-180"
        >
          <RefreshCw className="h-4 w-4" />
        </div>
      </button>

      {/* Interaction Hint Pill */}
      {!hasInteracted && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-4 flex items-center gap-1.5 rounded-full border border-orange/30 bg-surface/90 px-3.5 py-1.5 font-mono text-[11px] text-orange shadow-sm backdrop-blur-sm"
        >
          <RefreshCw className="h-3 w-3 animate-spin [animation-duration:4s]" />
          <span>{isTouch ? "Tap to see little Alvin" : "Click to see little Alvin"}</span>
        </motion.div>
      )}
    </div>
  );
}
