"use client";

import { type ReactNode, useCallback, useEffect, useRef } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export default function MagneticButton({
  children,
  className = "",
  strength = 18,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 350, damping: 20, mass: 0.5 });
  const y = useSpring(0, { stiffness: 350, damping: 20, mass: 0.5 });

  const moveTowardPointer = useCallback((clientX: number, clientY: number, pointerType: string) => {
    const element = ref.current;
    if (shouldReduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      x.jump(0);
      y.jump(0);
      return;
    }

    if (!element || pointerType === "touch" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      x.set(0);
      y.set(0);
      return;
    }

    const { left, top, width, height } = element.getBoundingClientRect();
    const deltaX = clientX - (left + width / 2 - x.get());
    const deltaY = clientY - (top + height / 2 - y.get());
    const distance = Math.hypot(deltaX, deltaY);
    const radius = Math.hypot(width, height) / 2 + 72;

    if (distance >= radius) {
      x.set(0);
      y.set(0);
      return;
    }

    const proximity = 1 - distance / radius;
    x.set(Math.max(-strength, Math.min(strength, deltaX * 0.5 * proximity)));
    y.set(Math.max(-strength, Math.min(strength, deltaY * 0.5 * proximity)));
  }, [shouldReduceMotion, strength, x, y]);

  useEffect(() => {
    const element = ref.current;
    if (!element || shouldReduceMotion) {
      x.set(0);
      y.set(0);
      return;
    }

    const handleWindowPointerMove = (event: PointerEvent) => {
      moveTowardPointer(event.clientX, event.clientY, event.pointerType);
    };
    const resetPosition = () => {
      x.set(0);
      y.set(0);
    };

    document.addEventListener("pointermove", handleWindowPointerMove, { capture: true, passive: true });
    window.addEventListener("pointerleave", resetPosition);
    window.addEventListener("pointercancel", resetPosition);

    return () => {
      document.removeEventListener("pointermove", handleWindowPointerMove, true);
      window.removeEventListener("pointerleave", resetPosition);
      window.removeEventListener("pointercancel", resetPosition);
    };
  }, [moveTowardPointer, shouldReduceMotion, x, y]);

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
