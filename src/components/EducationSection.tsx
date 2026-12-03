"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { MotionValue } from "framer-motion";
import { BriefcaseBusiness, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { useLanguage } from "@/i18n/LanguageProvider";
import Reveal from "./motion/Reveal";
import EducationPhotoSwitch from "./journey/EducationPhotoSwitch";
import JourneyGallery from "./journey/JourneyGallery";
import JourneyImage from "./journey/JourneyImage";
import JourneyLightbox from "./journey/JourneyLightbox";
import type { JourneyGalleryItem } from "./journey/types";

interface EducationTimelineMarkerProps {
  side: "left" | "right";
  paired: boolean;
  markerId: string;
  progress: MotionValue<number>;
  threshold: number;
}

function EducationTimelineMarker({
  side,
  paired,
  markerId,
  progress,
  threshold,
}: EducationTimelineMarkerProps) {
  const shouldReduceMotion = useReducedMotion();
  const fillProgress = useTransform(progress, (value) =>
    Math.min(1, Math.max(0, (value - threshold) / 0.0002))
  );
  const backgroundColor = useTransform(
    fillProgress,
    [0, 1],
    ["#252C37", "#E5484D"]
  );
  const borderColor = useTransform(fillProgress, [0, 1], ["#667080", "#E5484D"]);
  const boxShadow = useTransform(
    fillProgress,
    [0, 1],
    ["0 0 0 rgba(229,72,77,0)", "0 0 10px rgba(229,72,77,0.45)"]
  );
  const scale = useTransform(
    fillProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1, 1.08]
  );

  return (
    <motion.span
      aria-hidden="true"
      data-timeline-marker={markerId}
      style={{ backgroundColor, borderColor, boxShadow, scale }}
      className={`absolute -start-8 top-1/2 z-20 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 ring-4 ring-charcoal ${
        side === "left"
          ? paired
            ? "md:start-auto md:-end-[1.875rem]"
            : "md:start-auto md:-end-[2.4375rem]"
          : paired
            ? "md:-start-[1.875rem] md:end-auto"
            : "md:-start-[2.4375rem] md:end-auto"
      }`}
    />
  );
}

interface TimelineDotProps {
  progress: MotionValue<number>;
  threshold: number;
  top: number;
}

function TimelineDot({ progress, threshold, top }: TimelineDotProps) {
  const shouldReduceMotion = useReducedMotion();
  const fillProgress = useTransform(progress, (value) =>
    Math.min(1, Math.max(0, (value - threshold) / 0.0002))
  );
  const backgroundColor = useTransform(
    fillProgress,
    [0, 1],
    ["#252C37", "#E5484D"]
  );
  const borderColor = useTransform(fillProgress, [0, 1], ["#667080", "#E5484D"]);
  const boxShadow = useTransform(
    fillProgress,
    [0, 1],
    ["0 0 0 rgba(229,72,77,0)", "0 0 10px rgba(229,72,77,0.45)"]
  );
  const scale = useTransform(
    fillProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1, 1.08]
  );

  return (
    <motion.span
      data-timeline-internship-dot
      aria-hidden="true"
      style={{
        top,
        x: "-50%",
        y: "-50%",
        backgroundColor,
        borderColor,
        boxShadow,
        scale,
      }}
      className="absolute start-4 z-20 h-3.5 w-3.5 rounded-full border-2 ring-4 ring-charcoal md:start-1/2"
    />
  );
}

interface TimelineGeometry {
  firstThreshold: number;
  lastThreshold: number;
  lineTop: number;
  lineHeight: number;
  fillTop: number;
  fillHeight: number;
  preambleHeight: number;
  internshipTop: number | null;
  internshipThreshold: number | null;
}

export default function EducationSection() {
  const { educationJourney, internship, activities, futureTimeline } = portfolioData;
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineTrackRef = useRef<HTMLDivElement>(null);
  const internshipSectionRef = useRef<HTMLElement>(null);
  const progressRangeRef = useRef({ first: 0, last: 1 });
  const [markerThresholds, setMarkerThresholds] = useState<
    Record<string, number>
  >({});
  const [timelineGeometry, setTimelineGeometry] =
    useState<TimelineGeometry | null>(null);
  const [featuredPhotoIndex, setFeaturedPhotoIndex] = useState<number | null>(
    null
  );
  const educationRows: {
    id: string;
    stages: (typeof educationJourney)[number][];
  }[] = [];
  const hasDarElIman = educationJourney.some(
    (stage) => stage.id === "edu-dar-el-iman"
  );
  for (const stage of educationJourney) {
    if (stage.id === "edu-mti-junior-high" && hasDarElIman) continue;
    if (stage.id === "edu-dar-el-iman") {
      const mtiJuniorHigh = educationJourney.find(
        (candidate) => candidate.id === "edu-mti-junior-high"
      );
      educationRows.push({
        id: "junior-high-pair",
        stages: mtiJuniorHigh ? [stage, mtiJuniorHigh] : [stage],
      });
      continue;
    }
    educationRows.push({ id: stage.id, stages: [stage] });
  }

  const { scrollYProgress } = useScroll({
    target: lineTrackRef,
    offset: ["start 70%", "end 50%"],
  });
  const lineHeight = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 24,
  });
  const timelineProgress = shouldReduceMotion ? scrollYProgress : lineHeight;
  const segmentProgress = useTransform(timelineProgress, (value) => {
    const { first, last } = progressRangeRef.current;
    if (last <= first) return value >= last ? 1 : 0;
    return Math.min(1, Math.max(0, (value - first) / (last - first)));
  });

  useEffect(() => {
    const timeline = timelineRef.current;
    const lineTrack = lineTrackRef.current;
    if (!timeline || !lineTrack) return;

    let cancelled = false;
    let frame = 0;
    const measureThresholds = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (cancelled) return;
        const timelineRect = timeline.getBoundingClientRect();
        const trackRect = lineTrack.getBoundingClientRect();
        const measurementTop =
          trackRect.height > 0 ? trackRect.top : timelineRect.top;
        const measurementHeight =
          trackRect.height > 0 ? trackRect.height : timelineRect.height;
        if (measurementHeight === 0) return;

        const nextThresholds: Record<string, number> = {};
        timeline
          .querySelectorAll<HTMLElement>("[data-timeline-marker]")
          .forEach((marker) => {
            const id = marker.dataset.timelineMarker;
            if (!id) return;
            const markerRect = marker.getBoundingClientRect();
            const markerCenter = markerRect.top + markerRect.height / 2;
            nextThresholds[id] = Math.min(
              1,
              Math.max(0, (markerCenter - measurementTop) / measurementHeight)
            );
          });

        const internshipRect =
          internshipSectionRef.current?.getBoundingClientRect();
        const internshipTopEdge = internshipRect ? internshipRect.top : null;
        const internshipThreshold =
          internshipTopEdge === null
            ? null
            : Math.min(
                1,
                Math.max(
                  0,
                  (internshipTopEdge - measurementTop) / measurementHeight
                )
              );
        const educationThresholds = Object.values(nextThresholds);
        const firstThreshold =
          educationThresholds.length > 0
            ? Math.min(...educationThresholds)
            : 0;
        const lastThreshold =
          internshipThreshold ??
          (educationThresholds.length > 0
            ? Math.max(...educationThresholds)
            : 1);
        const trackTop = measurementTop - timelineRect.top;
        const nextGeometry: TimelineGeometry = {
          firstThreshold,
          lastThreshold,
          lineTop: trackTop + firstThreshold * measurementHeight,
          lineHeight: Math.max(
            0,
            (lastThreshold - firstThreshold) * measurementHeight
          ),
          fillTop: trackTop,
          fillHeight: Math.max(0, lastThreshold * measurementHeight),
          preambleHeight: Math.max(0, firstThreshold * measurementHeight),
          internshipTop:
            internshipTopEdge === null
              ? null
              : internshipTopEdge - timelineRect.top,
          internshipThreshold,
        };
        progressRangeRef.current = {
          first: 0,
          last: lastThreshold,
        };
        setTimelineGeometry((current) => {
          if (
            current &&
            Math.abs(current.firstThreshold - nextGeometry.firstThreshold) <
              0.0001 &&
            Math.abs(current.lastThreshold - nextGeometry.lastThreshold) <
              0.0001 &&
            Math.abs(current.lineTop - nextGeometry.lineTop) < 0.5 &&
            Math.abs(current.lineHeight - nextGeometry.lineHeight) < 0.5 &&
            Math.abs(current.fillTop - nextGeometry.fillTop) < 0.5 &&
            Math.abs(current.fillHeight - nextGeometry.fillHeight) < 0.5 &&
            Math.abs(current.preambleHeight - nextGeometry.preambleHeight) <
              0.5 &&
            Math.abs(
              (current.internshipTop ?? 0) - (nextGeometry.internshipTop ?? 0)
            ) < 0.5
          ) {
            return current;
          }
          return nextGeometry;
        });

        setMarkerThresholds((current) => {
          const currentIds = Object.keys(current);
          const nextIds = Object.keys(nextThresholds);
          if (
            currentIds.length === nextIds.length &&
            nextIds.every(
              (id) =>
                id in current &&
                Math.abs(current[id] - nextThresholds[id]) < 0.0001
            )
          ) {
            return current;
          }
          return nextThresholds;
        });
      });
    };

    measureThresholds();
    const resizeObserver = new ResizeObserver(measureThresholds);
    resizeObserver.observe(timeline);
    timeline
      .querySelectorAll<HTMLElement>("[data-timeline-row]")
      .forEach((row) => resizeObserver.observe(row));
    if (internshipSectionRef.current) {
      resizeObserver.observe(internshipSectionRef.current);
    }
    window.addEventListener("resize", measureThresholds);
    window.addEventListener("load", measureThresholds);
    window.addEventListener("portfolio:intro-complete", measureThresholds);
    document.fonts?.ready.then(() => {
      if (!cancelled) measureThresholds();
    });
    const settleTimeoutIds = [
      window.setTimeout(measureThresholds, 300),
      window.setTimeout(measureThresholds, 1200),
    ];

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("resize", measureThresholds);
      window.removeEventListener("load", measureThresholds);
      window.removeEventListener("portfolio:intro-complete", measureThresholds);
      settleTimeoutIds.forEach((timeoutId) =>
        window.clearTimeout(timeoutId)
      );
    };
  }, [language]);

  const internshipDescription =
    language === "en"
      ? internship.description
      : t.journey.internshipDescription;

  const internshipGallery = useMemo<JourneyGalleryItem[]>(
    () =>
      internship.photos.map((src, index) => ({
        src,
        title: t.journey.gallery.internshipPhotoTitle.replace(
          "{number}",
          String(index + 1).padStart(2, "0")
        ),
        category: internship.companyOrOrganization,
        date: internship.period,
        location: internship.location,
        description: internshipDescription,
      })),
    [
      internship.companyOrOrganization,
      internship.location,
      internship.period,
      internship.photos,
      t.journey.gallery.internshipPhotoTitle,
      internshipDescription,
    ]
  );
  const internshipMainItem = useMemo<JourneyGalleryItem>(
    () => ({
      src: "/images/journey/internship-meteor-inovasi-digital/internship-meteor.jpg",
      title:
        internshipGallery[0]?.title ??
        internship.title ??
        internship.companyOrOrganization,
      category: internship.companyOrOrganization,
      date: internship.period,
      location: internship.location,
      description: internshipDescription,
    }),
    [
      internshipGallery,
      internship.title,
      internship.companyOrOrganization,
      internship.location,
      internship.period,
      internshipDescription,
    ]
  );
  const internshipMainPhotos = useMemo<JourneyGalleryItem[]>(
    () => [internshipMainItem],
    [internshipMainItem]
  );
  const featuredInternshipPhoto =
    featuredPhotoIndex === null
      ? null
      : internshipMainPhotos[featuredPhotoIndex] ?? null;
  const closeFeaturedPhoto = useCallback(
    () => setFeaturedPhotoIndex(null),
    []
  );
  const showPreviousFeaturedPhoto = useCallback(() => {
    setFeaturedPhotoIndex((current) =>
      current === null
        ? null
        : (current - 1 + internshipMainPhotos.length) % internshipMainPhotos.length
    );
  }, [internshipMainPhotos.length]);
  const showNextFeaturedPhoto = useCallback(() => {
    setFeaturedPhotoIndex((current) =>
      current === null ? null : (current + 1) % internshipMainPhotos.length
    );
  }, [internshipMainPhotos.length]);

  const activityGallery = useMemo<JourneyGalleryItem[]>(
    () =>
      activities.map((activity, index) => ({
        src: activity.image,
        title: String(index + 1).padStart(2, "0"),
      })),
    [activities]
  );

  const titleWords = t.journey.title.split(/\s+/);

  const getEducationCopy = (
    stage: (typeof educationJourney)[number],
    index: number
  ) => {
    const stageTitle =
      language === "en"
        ? stage.title
        : t.journey.stageTitles[index] ?? stage.title;
    const description =
      language === "en"
        ? stage.description
        : t.journey.descriptions[index] ?? stage.description;
    const durationLabel =
      stage.duration === 1
        ? t.journey.labels.year
        : t.journey.labels.years;

    return { stageTitle, description, durationLabel };
  };

  const renderEducationCard = (
    stage: (typeof educationJourney)[number],
    index: number,
    side: "left" | "right",
    paired: boolean
  ) => {
    const { stageTitle, description } = getEducationCopy(stage, index);

    return (
      <div className="relative flex h-full flex-col">
        <EducationTimelineMarker
          side={side}
          paired={paired}
          markerId={stage.id}
          progress={timelineProgress}
          threshold={markerThresholds[stage.id] ?? 1}
        />
        <span
          aria-hidden="true"
          className={`absolute top-1/2 h-px -translate-y-1/2 bg-border-dark ${
            side === "left"
              ? "-start-6 w-6 md:start-auto md:-end-8 md:w-8"
              : "-start-6 w-6 md:-start-8 md:end-auto md:w-8"
          }`}
        />
        <Reveal
          delay={Math.min(index * 0.055, 0.22)}
          scale
          className="flex-1"
        >
          <article
            dir={language === "ar" ? "rtl" : "ltr"}
            className={`flex h-full flex-col overflow-hidden rounded-2xl border bg-surface transition-colors duration-300 ${
              stage.isActive
                ? "border-[#E5484D]/60 shadow-[0_0_32px_rgba(229,72,77,0.12)]"
                : "border-border-dark hover:border-[#E5484D]/40"
            }`}
          >
            <EducationPhotoSwitch stage={stage} />
            <div className="flex flex-1 flex-col gap-3 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E5484D] sm:text-xs">
                  {stage.stageCode}{" "}
                  <span className="text-ivory-muted">/</span>{" "}
                  {stageTitle}
                </span>
                {stage.isActive && (
                  <span className="rounded-full border border-[#E5484D]/30 bg-[#E5484D]/10 px-2.5 py-1 font-mono text-[10px] text-[#FF9A9F]">
                    {t.journey.details.currentlyStudying}
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-headline text-lg font-bold leading-snug text-ivory sm:text-xl">
                  {stage.institution}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-ivory-muted">
                  {description}
                </p>
              </div>

              {stage.details.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {stage.details.map((detail) => (
                    <span
                      key={detail}
                      className="rounded-full border border-border-dark bg-[#10141D] px-2.5 py-1 font-body text-[11px] leading-relaxed text-ivory-muted"
                    >
                      {t.journey.details[detail]}
                    </span>
                  ))}
                </div>
              )}

              {stage.location && (
                <p className="mt-auto flex items-start gap-2 font-body text-xs leading-relaxed text-ivory-muted">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5484D]"
                  />
                  <span>
                    <span className="text-ivory">
                      {t.journey.labels.location}:
                    </span>{" "}
                    {stage.location}
                  </span>
                </p>
              )}
            </div>
          </article>
        </Reveal>
      </div>
    );
  };

  const renderEducationDate = (
    stage: (typeof educationJourney)[number],
    index: number
  ) => {
    const { stageTitle, durationLabel } = getEducationCopy(stage, index);

    return (
      <div
        dir={language === "ar" ? "rtl" : "ltr"}
        className="border-y border-border-dark py-4"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E5484D]">
          {stage.stageCode} / {stageTitle}
        </span>
        <p className="mt-2 font-headline text-3xl font-semibold tracking-tight text-ivory/90">
          {stage.period}
        </p>
        <p className="mt-1 font-mono text-sm text-ivory-muted">
          {stage.duration} {durationLabel}
        </p>
      </div>
    );
  };

  const renderSmpEntry = (
    stage: (typeof educationJourney)[number],
    index: number,
    side: "left" | "right"
  ) => (
    <div
      key={stage.id}
      className={`flex w-full flex-col ${
        side === "left"
          ? "md:col-start-1 md:justify-self-end"
          : "md:col-start-2 md:justify-self-start"
      } md:row-start-1 md:w-[98%] md:max-w-[29.5rem]`}
    >
      <div className="relative flex flex-1 flex-col">
        {renderEducationCard(stage, index, side, true)}
      </div>
      <Reveal
        delay={Math.min(0.1 + index * 0.045, 0.28)}
        className="mt-3 flex min-h-14 items-center"
      >
        <div
          dir={language === "ar" ? "rtl" : "ltr"}
          className="flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 border-y border-border-dark px-3 py-2 text-center"
        >
          <span className="font-headline text-lg font-semibold text-ivory sm:text-xl">
            {stage.period}
          </span>
          <span
            aria-hidden="true"
            className="h-1 w-1 rounded-full bg-[#E5484D]"
          />
          <span className="font-mono text-sm text-ivory-muted">
            {stage.duration} {getEducationCopy(stage, index).durationLabel}
          </span>
        </div>
      </Reveal>
    </div>
  );

  const renderStandardEducationRow = (
    stage: (typeof educationJourney)[number],
    index: number,
    cardSide: "left" | "right"
  ) => (
    <div
      key={stage.id}
      data-timeline-row={stage.id}
      className="relative grid grid-cols-1 items-center gap-5 ps-10 md:grid-cols-2 md:gap-16 md:ps-0"
    >
      <div
        className={`w-full md:row-start-1 md:w-[98%] md:max-w-[29.5rem] ${
          cardSide === "left"
            ? "md:col-start-1 md:justify-self-end"
            : "md:col-start-2 md:justify-self-start"
        }`}
      >
        {renderEducationCard(stage, index, cardSide, false)}
      </div>
      <aside
        className={`flex items-center md:row-start-1 ${
          cardSide === "left"
            ? "md:col-start-2 md:ps-10"
            : "md:col-start-1 md:pe-10 md:text-right"
        }`}
      >
        <Reveal
          delay={Math.min(0.1 + index * 0.045, 0.28)}
          direction={cardSide === "left" ? "right" : "left"}
          className="w-full"
        >
          {renderEducationDate(stage, index)}
        </Reveal>
      </aside>
    </div>
  );

  return (
    <section
      id="journey"
      className="relative z-20 scroll-mt-16 bg-charcoal pt-20 pb-16 text-ivory sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ivory-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E5484D]" />
            <span>{t.journey.label}</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <h2
            aria-label={t.journey.title}
            className="mt-3 max-w-4xl text-section-title font-headline font-bold leading-[1.08] text-balance text-ivory"
          >
            {titleWords.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span
                  className="inline-block overflow-hidden pb-1 align-bottom"
                >
                  <motion.span
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    transition={{
                      duration: 0.58,
                      delay: index * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
                {index < titleWords.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-ivory-muted sm:text-base">
            {t.journey.subtitle}
          </p>
        </Reveal>

        <div
          ref={timelineRef}
          dir="ltr"
          className="relative mt-10 sm:mt-12"
        >
          <div
            ref={lineTrackRef}
            data-timeline-track
            aria-hidden="true"
            style={{ position: "absolute", top: 16, bottom: 16 }}
            className="pointer-events-none absolute start-4 top-4 bottom-4 w-px opacity-0 md:start-1/2 md:-translate-x-1/2"
          />
          <div
            data-timeline-base
            aria-hidden="true"
            style={{
              top: timelineGeometry?.lineTop ?? 0,
              height: timelineGeometry?.lineHeight ?? "100%",
            }}
            className="pointer-events-none absolute start-4 z-0 w-px bg-border-dark md:start-1/2 md:-translate-x-1/2"
          />
          {timelineGeometry && (
            <>
              <div
                data-timeline-preamble
                aria-hidden="true"
                style={{ height: timelineGeometry.preambleHeight }}
                className="absolute start-4 top-4 z-10 w-px border-l border-dashed border-border-dark md:start-1/2 md:-translate-x-1/2"
              />
              <motion.div
                data-timeline-progress
                aria-hidden="true"
                style={{
                  top: timelineGeometry.fillTop,
                  height: timelineGeometry.fillHeight,
                  scaleY: segmentProgress,
                }}
                className="absolute start-4 z-10 w-px origin-top bg-[var(--accent)] shadow-[0_0_12px_rgba(229,72,77,0.55)] md:start-1/2 md:-translate-x-1/2"
              />
            </>
          )}

          <div className="flex flex-col gap-14 sm:gap-16">
            {educationRows.map((row) => {
              if (row.id === "junior-high-pair") {
                return (
                  <div
                    key={row.id}
                    data-timeline-row={row.id}
                    className="relative grid grid-cols-1 items-stretch gap-x-18 gap-y-10 ps-10 md:grid-cols-2 md:gap-y-0 md:ps-0"
                  >
                    {row.stages.map((stage) =>
                      renderSmpEntry(
                        stage,
                        educationJourney.findIndex(
                          (candidate) => candidate.id === stage.id
                        ),
                        stage.id === "edu-dar-el-iman" ? "left" : "right"
                      )
                    )}
                  </div>
                );
              }

              const stage = row.stages[0];
              return stage
                ? renderStandardEducationRow(
                    stage,
                    educationJourney.findIndex(
                      (candidate) => candidate.id === stage.id
                    ),
                    stage.id === "edu-politeknik-negeri-padang"
                      ? "right"
                      : "left"
                  )
                : null;
            })}
          </div>

        <section
          ref={internshipSectionRef}
          className="mt-12 border-t border-border-dark pt-8 sm:mt-16 sm:pt-10"
        >
          <div className="mb-6 flex items-center gap-2">
            <BriefcaseBusiness aria-hidden="true" className="h-5 w-5 text-[#E5484D]" />
            <Reveal>
              <h3 className="font-headline text-xl font-bold text-ivory">
                {t.journey.labels.internship}
              </h3>
            </Reveal>
          </div>

          <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <Reveal scale className="min-w-0">
              <article
                dir={language === "ar" ? "rtl" : "ltr"}
                className="grid w-full min-w-0 overflow-hidden rounded-2xl border border-[#E5484D]/30 bg-surface sm:grid-cols-[12rem_minmax(0,1fr)]"
              >
                <div className="flex items-center justify-center bg-[#10141D] p-3 sm:p-4">
                  <button
                    type="button"
                    onClick={() => setFeaturedPhotoIndex(0)}
                    aria-label={`${t.journey.gallery.openPhoto}: ${internshipMainItem.title}`}
                    className="group relative block aspect-[16/9] w-full max-w-[10rem] overflow-hidden bg-[#10141D] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#E5484D]"
                  >
                    <JourneyImage
                      src={internshipMainPhotos[0].src}
                      alt={internshipMainItem.title}
                      sizes="(max-width: 640px) 80vw, 160px"
                      fit="adaptive"
                    />
                  </button>
                </div>

                <div className="p-4 sm:p-5">
                  <span className="inline-flex rounded-full border border-[#E5484D]/30 bg-[#E5484D]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FF9A9F]">
                    {t.journey.labels.internship}
                  </span>
                  <h4 className="mt-3 font-headline text-xl font-bold text-ivory">
                    {internship.companyOrOrganization}
                  </h4>
                  <p className="mt-2 font-body text-sm leading-relaxed text-ivory-muted">
                    {internshipDescription}
                  </p>

                  <dl className="mt-4 grid gap-3 border-t border-border-dark pt-3 sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[9px] uppercase tracking-wider text-ivory-muted">
                        {t.journey.labels.period}
                      </dt>
                      <dd className="mt-1 font-mono text-xs text-ivory">
                        {internship.period}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[9px] uppercase tracking-wider text-ivory-muted">
                        {t.journey.labels.duration}
                      </dt>
                      <dd className="mt-1 font-mono text-xs text-ivory">
                        {internship.duration} {t.journey.labels.months}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-mono text-[9px] uppercase tracking-wider text-ivory-muted">
                        {t.journey.labels.location}
                      </dt>
                      <dd className="mt-1 font-mono text-xs text-ivory">
                        {internship.location}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            </Reveal>

            <div className="min-w-0">
              <Reveal delay={0.08} direction="none" className="mb-4">
                <h4 className="font-headline text-sm font-semibold text-ivory">
                  {t.journey.labels.internshipPhotos}
                </h4>
              </Reveal>
              <JourneyGallery
                items={internshipGallery}
                label={t.journey.labels.internshipPhotos}
                layout="carousel"
                compact
                imageFit="adaptive"
              />
            </div>
          </div>
        </section>

        {timelineGeometry?.internshipTop != null &&
          timelineGeometry.internshipThreshold != null && (
            <TimelineDot
              progress={timelineProgress}
              threshold={timelineGeometry.internshipThreshold}
              top={timelineGeometry.internshipTop}
            />
          )}
        </div>

        <section className="mt-12 border-t border-border-dark pt-8 sm:mt-14 sm:pt-10">
          <Reveal direction="none" className="mb-5">
            <h3 className="font-headline text-xl font-bold text-ivory sm:text-2xl">
              {t.journey.labels.activities}
            </h3>
          </Reveal>
          <div className="rounded-2xl border border-[#E5484D]/20 bg-surface/40 p-3 sm:p-5">
            <JourneyGallery
              items={activityGallery}
              label={t.journey.labels.activities}
              layout="carousel"
              variant="activity"
              imageFit="adaptive"
            />
          </div>
        </section>

        {futureTimeline.length > 0 && (
          <section className="mt-14 border-t border-border-dark pt-10">
            <Reveal>
              <h3 className="mb-5 font-headline text-xl font-bold text-ivory">
                {t.journey.labels.futureTimeline}
              </h3>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {futureTimeline.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.06} scale>
                  <article
                    dir={language === "ar" ? "rtl" : "ltr"}
                    className="rounded-2xl border border-dashed border-border-dark bg-surface p-5"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#E5484D]">
                      {t.journey.futureStatus} · {item.period}
                    </span>
                    <h4 className="mt-2 font-headline text-base font-semibold text-ivory">
                      {item.title}
                    </h4>
                    <p className="mt-2 font-body text-sm leading-relaxed text-ivory-muted">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>

      <AnimatePresence>
        {featuredInternshipPhoto && featuredPhotoIndex !== null && (
          <JourneyLightbox
            item={featuredInternshipPhoto}
            index={featuredPhotoIndex}
            total={internshipMainPhotos.length}
            onClose={closeFeaturedPhoto}
            onPrevious={showPreviousFeaturedPhoto}
            onNext={showNextFeaturedPhoto}
            imageFit="adaptive"
          />
        )}
      </AnimatePresence>
    </section>
  );
}
