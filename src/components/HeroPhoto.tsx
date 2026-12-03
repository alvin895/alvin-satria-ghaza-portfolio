"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, User } from "lucide-react";
import { heroPhotos } from "@/data/portfolioData";

const PARTICLE_COLORS = ["#E5484D", "#F5F2EB", "#FFFFFF", "#FFB0B4"] as const;
const FIREWORK_PARTICLES = Array.from({ length: 24 }, (_, index) => ({
  angle: index * 15,
  color: PARTICLE_COLORS[index % PARTICLE_COLORS.length],
  distance: 30 + (index % 4) * 9,
  isSparkle: index % 6 === 0,
  size: index % 6 === 0 ? 10 : 3 + (index % 2),
}));

export default function HeroPhoto() {
  const [isChildhood, setIsChildhood] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [nowError, setNowError] = useState(false);
  const [childError, setChildError] = useState(false);
  const [burst, setBurst] = useState<{
    id: number;
    originX: number;
    originY: number;
  } | null>(null);
  const isAnimatingRef = useRef(false);
  const activeFaceRef = useRef(false);
  const animationTimerRef = useRef<number | null>(null);
  const fireworkTimerRef = useRef<number | null>(null);
  const burstSequenceRef = useRef(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const shouldReduceMotion = prefersReducedMotion === true;
  const flipDuration = shouldReduceMotion ? 0 : 0.75;

  useEffect(() => {
    const childPhoto = new window.Image();
    childPhoto.src = heroPhotos.child;

    return () => {
      if (animationTimerRef.current !== null) {
        window.clearTimeout(animationTimerRef.current);
      }
      if (fireworkTimerRef.current !== null) {
        window.clearTimeout(fireworkTimerRef.current);
      }
    };
  }, []);

  const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
    if (isAnimatingRef.current) return;

    const nextIsChildhood = !isChildhood;
    isAnimatingRef.current = true;
    activeFaceRef.current = nextIsChildhood;
    setIsAnimating(true);
    setIsChildhood(nextIsChildhood);

    if (!shouldReduceMotion) {
      const bounds = event.currentTarget.getBoundingClientRect();
      const originX =
        event.detail === 0
          ? bounds.width / 2
          : Math.min(bounds.width, Math.max(0, event.clientX - bounds.left));
      const originY =
        event.detail === 0
          ? bounds.height / 2
          : Math.min(bounds.height, Math.max(0, event.clientY - bounds.top));
      burstSequenceRef.current += 1;
      setBurst({ id: burstSequenceRef.current, originX, originY });
      if (fireworkTimerRef.current !== null) {
        window.clearTimeout(fireworkTimerRef.current);
      }
      fireworkTimerRef.current = window.setTimeout(() => {
        setBurst(null);
        fireworkTimerRef.current = null;
      }, 750);
    }

    animationTimerRef.current = window.setTimeout(() => {
      isAnimatingRef.current = false;
      setIsAnimating(false);
      animationTimerRef.current = null;
    }, shouldReduceMotion ? 100 : 1000);
  };

  const handleAnimationComplete = () => {
    if (!isAnimatingRef.current || activeFaceRef.current !== isChildhood) return;

    isAnimatingRef.current = false;
    setIsAnimating(false);
    if (animationTimerRef.current !== null) {
      window.clearTimeout(animationTimerRef.current);
      animationTimerRef.current = null;
    }
  };

  return (
    <div className="relative flex flex-col items-center gap-2">
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1 z-0 rounded-full bg-[#E5484D]/15 blur-2xl"
        />
        <button
          ref={buttonRef}
          type="button"
          onClick={handleToggle}
          aria-pressed={isChildhood}
          aria-busy={isAnimating}
          aria-disabled={isAnimating}
          aria-label={
            isChildhood
              ? "Tampilkan foto dewasa Alvin Satria Ghaza"
              : "Tampilkan foto masa kecil Alvin Satria Ghaza"
          }
          className="group relative z-10 isolate h-[min(78vw,300px)] w-[min(78vw,300px)] rounded-full border border-[#E5484D]/80 bg-surface p-[3px] shadow-[0_0_32px_rgba(229,72,77,0.2)] transition-colors hover:border-[#E5484D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#E5484D] sm:h-[320px] sm:w-[320px] lg:h-[360px] lg:w-[360px]"
          style={{ perspective: 1000 }}
        >
          <motion.div
            animate={{ rotateY: isChildhood ? 180 : 0 }}
            transition={{
              duration: flipDuration,
              ease: [0.22, 1, 0.36, 1],
            }}
            onAnimationComplete={handleAnimationComplete}
            className="relative h-full w-full rounded-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              aria-hidden={isChildhood}
              className="absolute inset-0 overflow-hidden rounded-full"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >
              {nowError ? (
                <div className="flex h-full w-full items-center justify-center text-[#E5484D]/70">
                  <User aria-hidden="true" className="h-16 w-16 stroke-[1]" />
                </div>
              ) : (
                <Image
                  src={heroPhotos.now}
                  alt="Foto Alvin Satria Ghaza saat ini"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 320px, 360px"
                  className="object-cover"
                  style={{ objectPosition: "center 45%" }}
                  onError={() => setNowError(true)}
                />
              )}
            </div>

            <div
              aria-hidden={!isChildhood}
              className="absolute inset-0 overflow-hidden rounded-full"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              {childError ? (
                <div className="flex h-full w-full items-center justify-center text-[#E5484D]/70">
                  <User aria-hidden="true" className="h-16 w-16 stroke-[1]" />
                </div>
              ) : (
                <Image
                  src={heroPhotos.child}
                  alt="Foto Alvin Satria Ghaza saat kecil"
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 320px, 360px"
                  className="object-cover"
                  onError={() => setChildError(true)}
                />
              )}
            </div>
          </motion.div>
        </button>

        {burst !== null && !shouldReduceMotion && (
          <div
            key={burst.id}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-full"
          >
            {FIREWORK_PARTICLES.map((particle, index) => {
              const radians = (particle.angle * Math.PI) / 180;
              const startX = burst.originX - particle.size / 2;
              const startY = burst.originY - particle.size / 2;

              return (
                <motion.span
                  key={`${burst.id}-${index}`}
                  initial={{ opacity: 0, scale: 0.35, x: startX, y: startY }}
                  animate={{
                    opacity: [0, 0.95, 0],
                    scale: particle.isSparkle ? [0.3, 1, 0.25] : [0.35, 1, 0.2],
                    x: startX + Math.cos(radians) * particle.distance,
                    y: startY + Math.sin(radians) * particle.distance,
                    rotate: particle.isSparkle ? [0, 45, 90] : 0,
                  }}
                  transition={{
                    duration: 0.62 + (index % 4) * 0.04,
                    delay: (index % 5) * 0.02,
                    ease: "easeOut",
                  }}
                  className="absolute left-0 top-0"
                  style={{
                    width: particle.size,
                    height: particle.size,
                    filter: `drop-shadow(0 0 4px ${particle.color})`,
                  }}
                >
                  {particle.isSparkle ? (
                    <svg viewBox="0 0 24 24" className="h-full w-full">
                      <path
                        d="M12 0C13.8 7.5 16.5 10.2 24 12C16.5 13.8 13.8 16.5 12 24C10.2 16.5 7.5 13.8 0 12C7.5 10.2 10.2 7.5 12 0Z"
                        fill={particle.color}
                      />
                    </svg>
                  ) : (
                    <span
                      className="block h-full w-full rounded-full"
                      style={{ backgroundColor: particle.color }}
                    />
                  )}
                </motion.span>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-0.5 text-[#E5484D]">
        <div className="flex items-center justify-center gap-1.5 whitespace-nowrap font-mono text-[10px] tracking-wide">
          <span className="font-semibold tracking-widest">
            {isChildhood ? "THEN" : "NOW"}
          </span>
          <span aria-hidden="true" className="text-ivory-muted">·</span>
          <span className="font-medium">Click here</span>
        </div>
        <motion.span
          aria-hidden="true"
          animate={shouldReduceMotion ? undefined : { y: [0, -3, 0], opacity: [0.7, 1, 0.7] }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <ArrowUp className="h-4 w-4" strokeWidth={1.75} />
        </motion.span>
      </div>
    </div>
  );
}
