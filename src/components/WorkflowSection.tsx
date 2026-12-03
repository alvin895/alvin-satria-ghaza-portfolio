"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type SVGProps,
} from "react";
import { usePathname } from "next/navigation";
import {
  Check,
  Code2,
  MonitorCheck,
  Play,
  ShieldCheck,
  Terminal,
  UserRound,
  Workflow,
  Boxes,
} from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageProvider";
import { workflowPipelineTranslations } from "@/i18n/translations";
import Reveal from "./motion/Reveal";

const stages = [
  { icon: UserRound, code: "01", row: 1, column: 1 },
  { icon: Terminal, code: "02", row: 1, column: 2 },
  { icon: Code2, code: "03", row: 1, column: 3 },
  { icon: Boxes, code: "04", row: 2, column: 3 },
  { icon: Workflow, code: "05", row: 2, column: 2 },
  { icon: GitHubMark, code: "06", row: 2, column: 1 },
  { icon: ShieldCheck, code: "07", row: 3, column: 1 },
  { icon: Play, code: "08", row: 3, column: 2 },
  { icon: MonitorCheck, code: "09", row: 3, column: 3 },
] as const;

const stageConnections = stages.slice(0, -1).map((_, index) => [index, index + 1] as const);

type PipelineStatus = "ready" | "running" | "complete";
type StageElement = HTMLElement | null;

interface MeasuredConnections {
  width: number;
  height: number;
  paths: string[];
  arrowheads: string[];
}

const emptyConnections: MeasuredConnections = {
  width: 0,
  height: 0,
  paths: [],
  arrowheads: [],
};

function GitHubMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.24.93.1-.72.39-1.21.7-1.49-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.09 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function measureConnections(
  container: HTMLElement | null,
  nodes: StageElement[],
  pairs: readonly (readonly [number, number])[],
): MeasuredConnections {
  if (!container) return emptyConnections;

  const bounds = container.getBoundingClientRect();
  if (bounds.width === 0 || bounds.height === 0) return emptyConnections;

  const connectors = pairs.map(([fromIndex, toIndex]) => {
    const from = nodes[fromIndex]?.getBoundingClientRect();
    const to = nodes[toIndex]?.getBoundingClientRect();
    if (!from || !to || from.width === 0 || to.width === 0) return null;

    const fromX = from.left + from.width / 2 - bounds.left;
    const fromY = from.top + from.height / 2 - bounds.top;
    const toX = to.left + to.width / 2 - bounds.left;
    const toY = to.top + to.height / 2 - bounds.top;
    const deltaX = toX - fromX;
    const deltaY = toY - fromY;
    const inset = Math.min(6, from.width / 4, to.width / 4, from.height / 4, to.height / 4);
    let startX = fromX;
    let startY = fromY;
    let endX = toX;
    let endY = toY;

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      const direction = Math.sign(deltaX);
      startX = fromX + direction * (from.width / 2 - inset);
      endX = toX - direction * (to.width / 2 - inset);
    } else {
      const direction = Math.sign(deltaY);
      startY = fromY + direction * (from.height / 2 - inset);
      endY = toY - direction * (to.height / 2 - inset);
    }

    const length = Math.hypot(endX - startX, endY - startY);
    if (length === 0) return null;
    const directionX = (endX - startX) / length;
    const directionY = (endY - startY) / length;
    const baseX = endX - directionX * 5;
    const baseY = endY - directionY * 5;
    const perpendicularX = -directionY * 2.5;
    const perpendicularY = directionX * 2.5;
    const path = `M ${startX.toFixed(2)} ${startY.toFixed(2)} L ${endX.toFixed(2)} ${endY.toFixed(2)}`;
    const arrowhead = `M ${endX.toFixed(2)} ${endY.toFixed(2)} L ${(baseX + perpendicularX).toFixed(2)} ${(baseY + perpendicularY).toFixed(2)} L ${(baseX - perpendicularX).toFixed(2)} ${(baseY - perpendicularY).toFixed(2)} Z`;
    return { path, arrowhead };
  });

  return {
    width: bounds.width,
    height: bounds.height,
    paths: connectors.map((connector) => connector?.path ?? ""),
    arrowheads: connectors.map((connector) => connector?.arrowhead ?? ""),
  };
}

function connectionsEqual(first: MeasuredConnections, second: MeasuredConnections) {
  return (
    Math.abs(first.width - second.width) < 0.25 &&
    Math.abs(first.height - second.height) < 0.25 &&
    first.paths.length === second.paths.length &&
    first.paths.every((path, index) => path === second.paths[index]) &&
    first.arrowheads.every((arrowhead, index) => arrowhead === second.arrowheads[index])
  );
}

function ConnectionLayer({
  layout,
  completedCount,
  activeIndex,
  markerId,
  runId,
  reduceMotion,
}: {
  layout: MeasuredConnections;
  completedCount: number;
  activeIndex: number;
  markerId: string;
  runId: number;
  reduceMotion: boolean;
}) {
  if (layout.width === 0 || layout.height === 0) return null;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <filter id={`${markerId}-glow`} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {layout.paths.map((path, index) => {
        if (!path) return null;
        const isComplete = index < completedCount;
        const isActive = index === activeIndex;
        return (
          <g
            key={`${index}-${path}`}
            opacity={isComplete ? 0.88 : isActive ? 0.95 : 0.48}
          >
            <path d={path} stroke="#E5484D" strokeWidth="1.25" strokeLinecap="round" />
            <path d={layout.arrowheads[index]} fill="#E5484D" />
          </g>
        );
      })}
      {activeIndex >= 0 && layout.paths[activeIndex] && !reduceMotion && (
        <circle
          key={`${runId}-${activeIndex}`}
          r="3"
          fill="#FFB0B4"
          filter={`url(#${markerId}-glow)`}
        >
          <animateMotion
            path={layout.paths[activeIndex]}
            dur="700ms"
            repeatCount="1"
            fill="freeze"
          />
        </circle>
      )}
    </svg>
  );
}

export default function WorkflowSection({ compact = false }: { compact?: boolean }) {
  const { language, t } = useLanguage();
  const copy = workflowPipelineTranslations[language];
  const reduceMotion = useReducedMotion() === true;
  const pathname = usePathname();
  const labels = copy.labels;
  const details = copy.details;
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<PipelineStatus>("ready");
  const [runId, setRunId] = useState(0);
  const [desktopConnections, setDesktopConnections] = useState(emptyConnections);
  const [mobileConnections, setMobileConnections] = useState(emptyConnections);
  const runningRef = useRef(false);
  const runIdRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLOListElement>(null);
  const desktopNodes = useRef<StageElement[]>(Array(stages.length).fill(null));
  const mobileNodes = useRef<StageElement[]>(Array(stages.length).fill(null));
  const instanceId = useId().replaceAll(":", "");
  const markerId = `workflow-arrow-${instanceId}`;

  const clearRun = useCallback(() => {
    runIdRef.current += 1;
    runningRef.current = false;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setRunId(runIdRef.current);
    setProgress(0);
    setStatus("ready");
  }, []);

  useEffect(() => {
    clearRun();
    const handleHashChange = () => clearRun();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [clearRun, pathname]);

  useEffect(() => {
    const activeRunId = runIdRef.current;
    if (status === "complete") {
      const timer = window.setTimeout(() => {
        timerRef.current = null;
        if (activeRunId !== runIdRef.current) return;

        runningRef.current = false;
        setProgress(0);
        setStatus("ready");
      }, 1700);
      timerRef.current = timer;

      return () => {
        window.clearTimeout(timer);
        if (timerRef.current === timer) timerRef.current = null;
      };
    }

    if (status !== "running") return;

    const timer = window.setTimeout(() => {
      timerRef.current = null;
      if (!runningRef.current || activeRunId !== runIdRef.current) return;

      if (progress === stages.length - 1) {
        setStatus("complete");
      } else {
        setProgress(progress + 1);
      }
    }, reduceMotion ? 220 : 700);
    timerRef.current = timer;

    return () => {
      window.clearTimeout(timer);
      if (timerRef.current === timer) timerRef.current = null;
    };
  }, [progress, reduceMotion, runId, status]);

  useEffect(() => {
    const updateLayouts = () => {
      const nextDesktop = measureConnections(desktopRef.current, desktopNodes.current, stageConnections);
      const nextMobile = measureConnections(mobileRef.current, mobileNodes.current, stageConnections);
      setDesktopConnections((current) =>
        connectionsEqual(current, nextDesktop) ? current : nextDesktop,
      );
      setMobileConnections((current) =>
        connectionsEqual(current, nextMobile) ? current : nextMobile,
      );
    };

    updateLayouts();
    const observer = new ResizeObserver(updateLayouts);
    if (desktopRef.current) observer.observe(desktopRef.current);
    if (mobileRef.current) observer.observe(mobileRef.current);
    desktopNodes.current.forEach((node) => node && observer.observe(node));
    mobileNodes.current.forEach((node) => node && observer.observe(node));
    window.addEventListener("resize", updateLayouts, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateLayouts);
    };
  }, [compact, labels]);

  const runPipeline = () => {
    if (runningRef.current || status !== "ready") return;

    const nextRunId = runIdRef.current + 1;
    runIdRef.current = nextRunId;
    runningRef.current = true;
    setRunId(nextRunId);
    setProgress(0);
    setStatus("running");
  };

  const activeConnectorIndex = status === "running" && progress > 0 ? progress - 1 : -1;
  const completedConnectorCount = status === "complete" ? stages.length - 1 : Math.max(0, progress - 1);
  const progressRatio =
    status === "complete"
      ? 1
      : status === "running"
        ? progress / (stages.length - 1)
        : 0;
  const statusText =
    status === "ready"
      ? "IDLE · READY"
      : status === "running"
        ? `RUNNING ${progress + 1}/${stages.length} · ${labels[progress]}`
        : `COMPLETE ${stages.length}/${stages.length} · ${labels[stages.length - 1]}`;
  const panelStateClass =
    status === "running"
      ? "workflow-panel--running"
      : status === "complete"
        ? "workflow-panel--complete"
        : "workflow-panel--idle";

  const renderStage = (index: number, mobile = false) => {
    const { icon: Icon, code, row, column } = stages[index];
    const isCurrent = index === progress && status === "running";
    const isActive = isCurrent && status === "running";
    const isComplete = index < progress || status === "complete";
    const StageIcon = isComplete ? Check : Icon;
    const stateClass = isActive
      ? "workflow-stage--active"
      : isComplete
        ? index === stages.length - 1 && status === "complete"
          ? "workflow-stage--final"
          : "workflow-stage--done"
        : isCurrent
          ? "workflow-stage--ready-current"
          : "";

    if (mobile) {
      return (
        <li
          key={code}
          ref={(element) => {
            mobileNodes.current[index] = element;
          }}
          data-stage-index={index}
          className={`workflow-stage workflow-stage--mobile relative z-10 flex items-center gap-2 px-2.5 py-2 ${compact ? "min-h-[48px]" : "min-h-[70px]"} ${stateClass}`}
        >
          <span className={`workflow-stage__icon flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${isComplete ? "border-[#E5484D]/50 bg-[#E5484D]/10 text-[#FFB0B4]" : "border-border-dark bg-surface text-ivory-muted"}`}>
            <StageIcon className={`h-4 w-4 ${isComplete ? "pipeline-check" : ""}`} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block break-words font-headline text-xs font-semibold leading-tight text-ivory">{labels[index]}</span>
            {!compact && <span className="mt-0.5 block truncate font-mono text-[9px] text-ivory-muted">{details[index]}</span>}
          </span>
          <span aria-hidden="true" className="workflow-stage__number font-mono text-[8px]">{code}</span>
          {isActive && <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FFB3AE]" />}
        </li>
      );
    }

    return (
      <article
        key={code}
        ref={(element) => {
          desktopNodes.current[index] = element;
        }}
        data-stage-index={index}
        className={`workflow-stage relative z-10 m-auto flex items-center ${compact ? "min-h-[44px] w-[min(100%,210px)] gap-1.5 px-1.5 py-1" : "min-h-[76px] w-[min(88%,210px)] gap-3 px-3 py-2.5"} ${stateClass}`}
        style={{ gridRow: row, gridColumn: column }}
      >
        <span className={`workflow-stage__icon flex shrink-0 items-center justify-center rounded-lg border ${compact ? "h-6 w-6" : "h-9 w-9"} ${isComplete ? "border-[#E5484D]/50 bg-[#E5484D]/10 text-[#FFB0B4]" : "border-border-dark bg-surface text-ivory-muted"}`}>
          <StageIcon className={`h-4 w-4 ${isComplete ? "pipeline-check" : ""}`} aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className={`block break-words font-headline font-semibold leading-tight text-ivory ${compact ? index === stages.length - 1 ? "text-[9px] tracking-[-0.02em]" : "text-[10px]" : "text-xs"}`}>{labels[index]}</span>
          {!compact && <span className="mt-0.5 block truncate font-mono text-[8px] text-ivory-muted">{details[index]}</span>}
        </span>
        <span aria-hidden="true" className="workflow-stage__number font-mono text-[8px]">{code}</span>
      </article>
    );
  };

  const pipelineContent = (
    <>
      {compact ? (
        <div className="mb-2">
          <p className="font-mono text-[10px] uppercase tracking-widest text-ivory-muted">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#E5484D]" />
            {language === "en" ? "PORTFOLIO WORKFLOW" : t.workflow.label}
          </p>
          <h2 className="mt-1 font-headline text-xl font-bold sm:text-2xl">{copy.title}</h2>
        </div>
      ) : (
        <>
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-ivory-muted">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#E5484D]" />
              {t.workflow.label}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-section-title font-headline font-bold">{copy.title}</h2>
              <p className="max-w-sm text-xs leading-relaxed text-ivory-muted">{copy.demo}</p>
            </div>
          </Reveal>
        </>
      )}

      <Reveal delay={0.12}>
        <div
          className={`${compact ? "mt-0 rounded-[18px] p-2.5 sm:p-3" : "mt-10 rounded-[18px] p-4 sm:p-6"} workflow-panel ${panelStateClass}`}
        >
          {status === "complete" && (
            <span key={runId} aria-hidden="true" className="workflow-completion-sweep" />
          )}
          <div className="relative z-10">
            <div className={`${compact ? "mb-1 gap-2" : "mb-5 gap-3"} flex flex-wrap items-center justify-between`}>
              {compact ? (
                <p
                  className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-ivory-muted"
                  role="status"
                  aria-live="polite"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      status === "complete"
                        ? "bg-emerald-400"
                        : status === "running"
                          ? "animate-pulse bg-[#E5484D]"
                          : "bg-ivory-muted/50"
                    }`}
                  />
                  <span className="text-ivory/75">{statusText}</span>
                </p>
              ) : (
                <p
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted"
                  role="status"
                  aria-live="polite"
                >
                  {statusText}
                </p>
              )}
              <button
                type="button"
                onClick={runPipeline}
                disabled={status !== "ready"}
                aria-label={status === "running" ? "Workflow running" : status === "complete" ? "Workflow completing" : "Run workflow"}
                className="inline-flex min-w-24 items-center justify-center gap-2 rounded-full border border-[#E5484D]/60 bg-[#E5484D]/10 px-3 py-1.5 font-mono text-[9px] font-semibold tracking-[0.14em] text-[#FFB0B4] transition-colors hover:border-[#E5484D] hover:bg-[#E5484D]/20 disabled:cursor-wait disabled:opacity-60"
              >
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                RUN
              </button>
            </div>
            {compact && (
              <div
                className="workflow-progress-track mb-0.5 h-0.5 w-full overflow-hidden rounded-full"
                role="progressbar"
                aria-label="Workflow progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progressRatio * 100)}
              >
                <span
                  className="workflow-progress-fill block h-full rounded-full"
                  style={{ transform: `scaleX(${progressRatio})` }}
                />
              </div>
            )}
            {!compact && (
              <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-ivory-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E5484D]" />
                {statusText}
              </p>
            )}

            <div
              ref={desktopRef}
              className={`relative hidden md:block ${compact ? "aspect-[900/390]" : "aspect-[900/470]"}`}
            >
              <ConnectionLayer
                layout={desktopConnections}
                completedCount={completedConnectorCount}
                activeIndex={activeConnectorIndex}
                markerId={`${markerId}-desktop`}
                runId={runId}
                reduceMotion={reduceMotion}
              />
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-1">
                {stages.map((_, index) => renderStage(index))}
              </div>
            </div>

            <ol ref={mobileRef} className="relative grid gap-2 md:hidden">
              <ConnectionLayer
                layout={mobileConnections}
                completedCount={completedConnectorCount}
                activeIndex={activeConnectorIndex}
                markerId={`${markerId}-mobile`}
                runId={runId}
                reduceMotion={reduceMotion}
              />
              {stages.map((_, index) => renderStage(index, true))}
            </ol>
          </div>
        </div>
      </Reveal>
    </>
  );

  if (compact) {
    return <div className="w-full min-w-0 text-ivory">{pipelineContent}</div>;
  }

  return (
    <section className="bg-charcoal py-24 text-ivory">
      <div className="mx-auto max-w-[1200px] px-6">{pipelineContent}</div>
    </section>
  );
}
