"use client";

import { useEffect, useState } from "react";
import { Check, Circle } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { useLanguage } from "@/i18n/LanguageProvider";
import Reveal from "./motion/Reveal";

const TARGET_CHECKLIST_STORAGE_KEY = "alsagh-target-checklist";

export default function TargetSection() {
  const { t } = useLanguage();
  const { personalGoals } = portfolioData;

  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(TARGET_CHECKLIST_STORAGE_KEY);
      if (stored) {
        setCompletedIds(
          JSON.parse(stored).filter((item: string) => typeof item === "string")
        );
      }
    } catch {
      // ignore malformed stored checklist
    }
  }, []);

  const totalGoals = personalGoals.length;
  const completedGoals = personalGoals.filter((goal) => completedIds.includes(goal.id)).length;
  const progressPercent = totalGoals === 0 ? 0 : Math.round((completedGoals / totalGoals) * 100);
  const remainingGoals = totalGoals - completedGoals;

  const goalTitles: Record<string, string> = {
    "goal-01": t.target.goal1Title,
    "goal-02": t.target.goal2Title,
    "goal-03": t.target.goal3Title,
    "goal-04": t.target.goal4Title,
    "goal-05": t.target.goal5Title,
    "goal-06": t.target.goal6Title,
    "goal-07": t.target.goal7Title,
    "goal-08": t.target.goal8Title,
    "goal-09": t.target.goal9Title,
    "goal-10": t.target.goal10Title,
  };

  const goalGroups = [
    {
      key: "academicCareer",
      label: t.target.academicCareer,
      goals: personalGoals.filter((goal) => goal.category === "academicCareer"),
    },
    {
      key: "learningDevelopment",
      label: t.target.learningDevelopment,
      goals: personalGoals.filter((goal) => goal.category === "learningDevelopment"),
    },
  ];

  const toggleGoal = (id: string) => {
    setCompletedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleResetProgress = () => {
    if (window.confirm(t.target.resetConfirm)) {
      setCompletedIds([]);
    }
  };

  return (
    <section id="target" className="relative z-20 scroll-mt-16 overflow-hidden bg-charcoal pt-20 pb-16 text-ivory lg:pb:20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[min(90vw,620px)] -translate-x-1/2 rounded-full bg-[#E5484D]/[0.07] blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px:6">
        <Reveal>
          <div className="flex flex-col">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ivory-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E5484D]" aria-hidden="true" />
              {t.target.label}
            </p>
            <h2 className="text-section-title mt-3 font-headline font-bold text-balance text-ivory">
              {t.target.title}
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-headline text-2xl font-bold text-ivory">
                {completedGoals} / {totalGoals} {t.target.statusDone}
              </p>
              <span className="font-mono text-xs text-ivory-muted">{progressPercent}%</span>
            </div>
            <div
              className="mt-3 h-2 w-full overflow-hidden rounded-full border border-border-dark bg-surface"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressPercent}
              aria-label={t.target.title}
            >
              <div className="h-full rounded-full bg-[#E5484D]" style={{ width: `${progressPercent}%` }} />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {goalGroups.map((group) => {
                const groupGoals = group.goals;
                const groupCompleted = groupGoals.filter((goal) => completedIds.includes(goal.id)).length;
                const groupPercent = groupGoals.length === 0 ? 0 : Math.round((groupCompleted / groupGoals.length) * 100);
                return (
                  <div key={group.key} className="rounded-2xl border border-border-dark bg-surface p-5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-headline text-sm font-bold text-ivory">{group.label}</p>
                      <p className="font-mono text-xs text-ivory-muted">
                        {groupCompleted} / {groupGoals.length} {t.target.statusDone}
                      </p>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-bg-charcoal">
                      <div className="h-full rounded-full bg-[#E5484D]/70" style={{ width: `${groupPercent}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 font-mono text-[11px] text-ivory-muted">
              {remainingGoals} {t.target.statusNotDone}
            </p>
            <button
              type="button"
              onClick={handleResetProgress}
              className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full border border-border-dark bg-surface px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-ivory-muted transition-colors hover:border-[#E5484D]/60 hover:text-[#E5484D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5484D]"
            >
              {t.target.resetProgress}
            </button>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col gap-8">
          {goalGroups.map((group) => (
            <div key={group.key} className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-headline text-lg font-bold text-ivory">{group.label}</h3>
                <span className="font-mono text-xs text-ivory-muted">
                  {group.goals.filter((goal) => completedIds.includes(goal.id)).length} / {group.goals.length} {t.target.statusDone}
                </span>
              </div>
              <ul className="flex flex-col gap-3">
                {group.goals.map((goal) => {
                  const goalIndex = personalGoals.findIndex((item) => item.id === goal.id);
                  const isCompleted = completedIds.includes(goal.id);
                  return (
                    <li
                      key={goal.id}
                      onClick={() => toggleGoal(goal.id)}
                      className="flex cursor-pointer items-center gap-4 rounded-2xl border border-border-dark bg-surface px-5 py-4"
                    >
                      <span className="font-mono text-xs text-ivory-muted">{goalIndex + 1}</span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                        {isCompleted ? (
                          <Check className="h-4 w-4 text-[#E5484D]" aria-hidden="true" />
                        ) : (
                          <Circle className="h-5 w-5 text-ivory-muted/60" aria-hidden="true" />
                        )}
                      </span>
                      <span
                        className={`flex-1 font-body text-sm ${isCompleted ? "text-ivory-muted line-through decoration-[#E5484D]/60" : "text-ivory"}`}
                      >
                        {goalTitles[goal.id]}
                      </span>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider ${isCompleted ? "text-[#FF9A9F]" : "text-ivory-muted"}`}
                      >
                        {isCompleted ? t.target.statusDone : t.target.statusNotDone}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
