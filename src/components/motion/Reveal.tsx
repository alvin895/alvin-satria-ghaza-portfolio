"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EASING } from "@/lib/motion";

const introCompleteEvent = "portfolio:intro-complete";

function subscribeToIntroComplete(onChange: () => void) {
  window.addEventListener(introCompleteEvent, onChange);
  return () => window.removeEventListener(introCompleteEvent, onChange);
}

function getIntroReadySnapshot() {
  const gate = document.querySelector<HTMLElement>("[data-intro-loader-gate]");
  return !gate || gate.dataset.ready === "true";
}

function getIntroReadyServerSnapshot() {
  return false;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  scale?: boolean;
}

export default function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  scale = false,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const revealRef = useRef<HTMLDivElement>(null);
  const canReveal = useSyncExternalStore(
    subscribeToIntroComplete,
    getIntroReadySnapshot,
    getIntroReadyServerSnapshot
  );
  const isInView = useInView(revealRef, { once: false, margin: "-60px" });

  const getOffset = () => {
    if (shouldReduceMotion || direction === "none") return { x: 0, y: 0 };
    switch (direction) {
      case "up":
        return { x: 0, y: 26 };
      case "down":
        return { x: 0, y: -26 };
      case "left":
        return { x: 26, y: 0 };
      case "right":
        return { x: -26, y: 0 };
      default:
        return { x: 0, y: 0 };
    }
  };

  const offset = getOffset();
  const variants = {
    hidden: {
      opacity: 0,
      x: offset.x,
      y: offset.y,
      scale: scale ? 0.97 : 1,
    },
    visible: { opacity: 1, x: 0, y: 0, scale: 1 },
  };

  return (
    <motion.div
      ref={revealRef}
      initial={shouldReduceMotion ? false : "hidden"}
      animate={shouldReduceMotion || (canReveal && isInView) ? "visible" : "hidden"}
      variants={variants}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        delay,
        ease: EASING,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
