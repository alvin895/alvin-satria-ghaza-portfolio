"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface MarqueeProps {
  children: ReactNode;
  speed?: number; // duration in seconds
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  className?: string;
}

export default function Marquee({
  children,
  speed = 28,
  direction = "left",
  pauseOnHover = true,
  className = "",
}: MarqueeProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={`flex overflow-x-auto py-2 ${className}`}>
        <div className="flex shrink-0 gap-6">{children}</div>
      </div>
    );
  }

  const initialX = direction === "left" ? "0%" : "-50%";
  const animateX = direction === "left" ? "-50%" : "0%";

  return (
    <div
      className={`group relative flex overflow-hidden select-none ${className}`}
    >
      <motion.div
        initial={{ x: initialX }}
        animate={{ x: animateX }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
        }}
        className={`flex shrink-0 items-center gap-6 ${
          pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""
        }`}
        style={{ willChange: "transform" }}
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}
