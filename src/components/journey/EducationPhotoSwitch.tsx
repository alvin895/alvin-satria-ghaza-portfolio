"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Repeat2 } from "lucide-react";
import type { EducationStage } from "@/data/portfolioData";
import { useLanguage } from "@/i18n/LanguageProvider";
import JourneyImage from "./JourneyImage";

interface EducationPhotoSwitchProps {
  stage: EducationStage;
}

export default function EducationPhotoSwitch({
  stage,
}: EducationPhotoSwitchProps) {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activePhoto, setActivePhoto] = useState(0);
  const photoNumber = String(activePhoto + 1).padStart(2, "0");

  return (
    <button
      type="button"
      onClick={() => setActivePhoto((current) => (current + 1) % stage.photos.length)}
      aria-label={`${t.journey.gallery.switchPhoto}: ${stage.institution}, ${photoNumber} / 02`}
      className="group relative block aspect-[16/9] w-full overflow-hidden border-b border-border-dark bg-[#10141D] text-start focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#E5484D]"
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={stage.photos[activePhoto]}
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, x: 8, scale: 0.99, rotate: 0.4 }
          }
          animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
          exit={
            shouldReduceMotion
              ? undefined
              : { opacity: 0, x: -8, scale: 0.99, rotate: -0.4 }
          }
          transition={{ duration: shouldReduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <JourneyImage
            src={stage.photos[activePhoto]}
            alt={`${stage.institution} — ${photoNumber} / 02`}
            sizes="(max-width: 768px) 90vw, 560px"
            fit="adaptive"
          />
        </motion.div>
      </AnimatePresence>

      <span className="absolute end-3 top-3 rounded-full border border-white/15 bg-[#08090D]/75 px-2.5 py-1 font-mono text-[10px] text-ivory backdrop-blur-sm">
        {photoNumber} / 02
      </span>
      <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-[#08090D]/85 to-transparent px-4 pb-3 pt-10 text-xs text-ivory-muted">
        <span className="inline-flex items-center gap-2">
          <Repeat2 aria-hidden="true" className="h-3.5 w-3.5 text-[#E5484D]" />
          {t.journey.gallery.switchPhoto}
        </span>
        <span className="font-mono text-[10px] text-ivory-muted">
          {stage.stageCode}
        </span>
      </span>
    </button>
  );
}
