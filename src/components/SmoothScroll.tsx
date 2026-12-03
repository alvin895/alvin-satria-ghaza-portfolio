"use client";

import { useEffect } from "react";
import Lenis from "lenis";

const NAVBAR_SCROLL_OFFSET = -64;
const ANCHOR_NAVIGATE_EVENT = "portfolio:anchor-navigate";
const ANCHOR_SETTLED_EVENT = "portfolio:anchor-settled";
const SECTION_IDS = ["home", "about", "journey", "log", "target", "contact"];

function getAnchorScrollOffset(target: HTMLElement) {
  const scrollMarginTop = Number.parseFloat(
    window.getComputedStyle(target).scrollMarginTop,
  );
  if (Number.isFinite(scrollMarginTop) && scrollMarginTop > 0) {
    // Lenis already subtracts scroll-margin-top from the scroll target.
    // About keeps its final landing position (section top at 64px).
    // Journey, Log, Target and Contact must start at the very top of the
    // viewport so no tail of the previous section remains visible; their own
    // top padding places the label under the navbar.
    if (target.id === "about") return 0;
    if (["journey", "log", "target", "contact"].includes(target.id)) {
      return scrollMarginTop;
    }
    return -scrollMarginTop;
  }
  return NAVBAR_SCROLL_OFFSET;
}

export default function SmoothScroll() {
  useEffect(() => {
    const emit = (name: string, detail?: unknown) => {
      window.dispatchEvent(new CustomEvent(name, { detail }));
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let lenis: Lenis | null = null;
    let animationFrameId: number | undefined;
    let initialHashTimeoutId: number | undefined;
    let realignFrame: number | undefined;
    let languageObserver: MutationObserver | undefined;
    let handleAnchorClick: ((event: MouseEvent) => void) | undefined;
    let handleHashChange: (() => void) | undefined;
    const initialCleanupFns: Array<() => void> = [];
    let cancelled = false;

    const start = () => {
      if (cancelled) return;

      if (!prefersReducedMotion) {
        lenis = new Lenis({
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: "vertical",
          gestureOrientation: "vertical",
          smoothWheel: true,
          touchMultiplier: 1.5,
        });
        const raf = (time: number) => {
          lenis?.raf(time);
          animationFrameId = requestAnimationFrame(raf);
        };
        animationFrameId = requestAnimationFrame(raf);
      }

      const scrollToHash = (hash: string, duration: number) => {
        const id = hash.replace(/^#/, "");
        if (!id) {
          emit(ANCHOR_NAVIGATE_EVENT, { id: "home" });
          if (lenis) {
            lenis.scrollTo(0, {
              duration,
              onComplete: () => emit(ANCHOR_SETTLED_EVENT),
            });
          } else {
            window.scrollTo({ top: 0 });
            emit(ANCHOR_SETTLED_EVENT);
          }
          return;
        }
        const target = document.getElementById(id);
        if (!target) return;
        emit(ANCHOR_NAVIGATE_EVENT, { id });
        if (lenis) {
          lenis.scrollTo(target, {
            offset: getAnchorScrollOffset(target),
            duration,
            onComplete: () => emit(ANCHOR_SETTLED_EVENT),
          });
        } else {
          target.scrollIntoView();
          emit(ANCHOR_SETTLED_EVENT);
        }
      };

      handleAnchorClick = (event: MouseEvent) => {
        const target = event.target instanceof Element ? event.target.closest("a") : null;
        if (!target) return;
        const href = target.getAttribute("href");
        if (href && href.startsWith("#") && href.length > 1) {
          if (document.getElementById(href.slice(1))) {
            event.preventDefault();
            scrollToHash(href, 1.1);
            window.history.pushState(null, "", href);
          }
        }
      };

      document.addEventListener("click", handleAnchorClick);

      // Back/forward and manual hash edits use the same path as navbar clicks.
      handleHashChange = () => {
        scrollToHash(window.location.hash, 0.9);
      };
      window.addEventListener("hashchange", handleHashChange);

      // Re-align the section currently in view after translated text reflows.
      let lastLanguage = document.documentElement.lang;
      const handleLanguageChange = () => {
        const language = document.documentElement.lang;
        if (language === lastLanguage) return;
        lastLanguage = language;
        if (realignFrame !== undefined) cancelAnimationFrame(realignFrame);
        realignFrame = requestAnimationFrame(() => {
          realignFrame = undefined;
          const doc = document.documentElement;
          let currentId = "home";
          if (window.scrollY + window.innerHeight >= doc.scrollHeight - 8) {
            currentId = "contact";
          } else {
            for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
              const el = document.getElementById(SECTION_IDS[i]);
              if (el && el.getBoundingClientRect().top <= 160) {
                currentId = SECTION_IDS[i];
                break;
              }
            }
          }
          scrollToHash(`#${currentId}`, 0.5);
        });
      };
      languageObserver = new MutationObserver(handleLanguageChange);
      languageObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"],
      });

      // Initial hash scroll on page load if applicable.
      // Wait until the intro loader finishes so fonts/images settle and layout is stable.
      const initialHash = window.location.hash;
      if (initialHash && document.getElementById(initialHash.slice(1))) {
        const runInitialScroll = () => {
          scrollToHash(initialHash, 1.0);
        };
        initialHashTimeoutId = window.setTimeout(runInitialScroll, 80);
      }
    };

    if (document.documentElement.dataset.introReady === "true") {
      start();
    } else {
      const onIntroReady = () => start();
      window.addEventListener("portfolio:intro-complete", onIntroReady, { once: true });
      initialCleanupFns.push(() =>
        window.removeEventListener("portfolio:intro-complete", onIntroReady)
      );
    }

    return () => {
      cancelled = true;
      if (handleAnchorClick) document.removeEventListener("click", handleAnchorClick);
      if (handleHashChange) window.removeEventListener("hashchange", handleHashChange);
      window.clearTimeout(initialHashTimeoutId);
      if (realignFrame !== undefined) cancelAnimationFrame(realignFrame);
      languageObserver?.disconnect();
      initialCleanupFns.forEach((fn) => fn());
      if (animationFrameId !== undefined) cancelAnimationFrame(animationFrameId);
      lenis?.destroy();
    };
  }, []);

  return null;
}
