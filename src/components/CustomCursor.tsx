"use client";

import { useEffect, useRef } from "react";

const interactiveSelector =
  "a[href], button:not(:disabled), [role='button'], [role='link'], summary, label, select:not(:disabled), input[type='button']:not(:disabled), input[type='submit']:not(:disabled), input[type='reset']:not(:disabled), input[type='checkbox']:not(:disabled), input[type='radio']:not(:disabled), input[type='range']:not(:disabled), input[type='file']:not(:disabled), input[type='color']:not(:disabled), [data-cursor-interactive]";
const textInputSelector =
  "textarea, [contenteditable='true'], input:not([type='button']):not([type='submit']):not([type='reset']):not([type='checkbox']):not([type='radio']):not([type='range']):not([type='file']):not([type='color'])";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cursor = cursorRef.current;
    const trail = trailRef.current;
    if (!cursor || !trail) return;

    let targetX = -100;
    let targetY = -100;
    let lastPointerX = -1;
    let lastPointerY = -1;
    let trailX = targetX;
    let trailY = targetY;
    let animationFrame = 0;
    let targetSyncFrame = 0;
    let movementTimer: number | undefined;
    let isVisible = false;
    let isInteractive = false;
    let isTextInput = false;

    cursor.style.left = "0px";
    cursor.style.top = "0px";
    trail.style.left = "0px";
    trail.style.top = "0px";

    const positionCursor = (element: HTMLDivElement, x: number, y: number) => {
      element.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const updateVisibility = () => {
      cursor.style.opacity = isVisible && !isTextInput ? "1" : "0";
      trail.style.opacity =
        isVisible && !isTextInput && !isInteractive && !reducedMotion.matches ? "0.8" : "0";
    };

    const moveTrail = () => {
      trailX += (targetX - trailX) * 0.42;
      trailY += (targetY - trailY) * 0.42;
      positionCursor(trail, trailX, trailY);

      if (Math.abs(targetX - trailX) > 0.4 || Math.abs(targetY - trailY) > 0.4) {
        animationFrame = window.requestAnimationFrame(moveTrail);
      } else {
        animationFrame = 0;
      }
    };

    const updateCursorMode = (target: Element | null) => {
      const trailWasSuppressed = isInteractive || isTextInput;
      const interactive = target?.closest(interactiveSelector);
      isTextInput = Boolean(target?.closest(textInputSelector));
      isInteractive = Boolean(interactive) && !isTextInput;
      cursor.classList.toggle("custom-cursor--interactive", isInteractive);

      if (isInteractive || isTextInput) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        trailX = targetX;
        trailY = targetY;
      } else if (!animationFrame && !reducedMotion.matches) {
        if (trailX === -100 || trailWasSuppressed) {
          trailX = targetX;
          trailY = targetY;
        }
        animationFrame = window.requestAnimationFrame(moveTrail);
      }

      updateVisibility();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      targetX = event.clientX;
      targetY = event.clientY;
      lastPointerX = targetX;
      lastPointerY = targetY;
      positionCursor(cursor, targetX, targetY);
      isVisible = true;
      updateCursorMode(event.target instanceof Element ? event.target : null);

      cursor.classList.add("custom-cursor--moving");
      window.clearTimeout(movementTimer);
      movementTimer = window.setTimeout(() => {
        cursor.classList.remove("custom-cursor--moving");
      }, 120);
    };

    const syncCursorTarget = () => {
      targetSyncFrame = 0;
      if (!isVisible || lastPointerX < 0 || lastPointerY < 0) return;
      updateCursorMode(document.elementFromPoint(lastPointerX, lastPointerY));
    };

    const scheduleCursorTargetSync = () => {
      if (!isVisible || targetSyncFrame) return;
      targetSyncFrame = window.requestAnimationFrame(syncCursorTarget);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse") cursor.classList.add("custom-cursor--pressed");
    };

    const onPointerUp = () => cursor.classList.remove("custom-cursor--pressed");

    const onReducedMotionChange = () => {
      if (reducedMotion.matches) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
      updateVisibility();
    };

    const onPointerLeave = () => {
      isVisible = false;
      isInteractive = false;
      isTextInput = false;
      cursor.classList.remove("custom-cursor--interactive", "custom-cursor--pressed");
      updateVisibility();
    };

    const startTracking = () => {
      if (!finePointer.matches) return;
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      window.addEventListener("pointercancel", onPointerUp, { passive: true });
      window.addEventListener("scroll", scheduleCursorTargetSync, { passive: true });
      window.addEventListener("resize", scheduleCursorTargetSync, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("blur", onPointerLeave);
    };

    const stopTracking = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("scroll", scheduleCursorTargetSync);
      window.removeEventListener("resize", scheduleCursorTargetSync);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      window.cancelAnimationFrame(animationFrame);
      window.cancelAnimationFrame(targetSyncFrame);
      animationFrame = 0;
      targetSyncFrame = 0;
      window.clearTimeout(movementTimer);
      isVisible = false;
      isInteractive = false;
      isTextInput = false;
      cursor.classList.remove("custom-cursor--interactive", "custom-cursor--pressed");
      updateVisibility();
    };

    const onPointerCapabilityChange = () => {
      if (finePointer.matches) startTracking();
      else stopTracking();
    };

    const startWhenReady = () => {
      if (!finePointer.matches) return;
      startTracking();
    };

    finePointer.addEventListener("change", onPointerCapabilityChange);
    reducedMotion.addEventListener("change", onReducedMotionChange);

    if (document.documentElement.dataset.introReady === "true") startWhenReady();
    else window.addEventListener("portfolio:intro-complete", startWhenReady, { once: true });

    return () => {
      window.removeEventListener("portfolio:intro-complete", startWhenReady);
      finePointer.removeEventListener("change", onPointerCapabilityChange);
      reducedMotion.removeEventListener("change", onReducedMotionChange);
      stopTracking();
    };
  }, []);

  return (
    <>
      <div ref={trailRef} aria-hidden="true" className="custom-cursor-trail" />
      <div ref={cursorRef} aria-hidden="true" className="custom-cursor">
        <span className="custom-cursor__crosshair">
          <span className="custom-cursor__ring" />
          <span className="custom-cursor__horizontal" />
          <span className="custom-cursor__vertical" />
          <span className="custom-cursor__point" />
        </span>
        <svg
          className="custom-cursor__hand"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          shapeRendering="geometricPrecision"
          stroke="#FF6B73"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M18 11V8a2 2 0 0 0-4 0v3M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8"
          />
          <path
            d="M18 8a2 2 0 0 1 4 0v8a6 6 0 0 1-6 6h-2c-2 0-3.5-.5-5-2l-5.5-5.5a2 2 0 0 1 2.83-2.83L10 15"
          />
        </svg>
      </div>
    </>
  );
}
