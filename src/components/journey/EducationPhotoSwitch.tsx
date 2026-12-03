"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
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

  useEffect(() => {
    stage.photos.forEach((src) => {
      const image = new window.Image();
      image.decoding = "async";
      image.src = src;
      if (image.complete) return;
      if (typeof image.decode === "function") {
        void image.decode().catch(() => undefined);
      }
    });
  }, [stage.photos]);

  return (
    <button
      type="button"
      onClick={() => setActivePhoto((current) => (current + 1) % stage.photos.length)}
      aria-label={`${t.journey.gallery.switchPhoto}: ${stage.institution}, ${photoNumber} / 02`}
      className="group relative block aspect-[16/9] w-full overflow-hidden border-b border-border-dark bg-[#10141D] text-start focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#E5484D]"
    >
      {stage.photos.map((src, index) => {
        const isActive = index === activePhoto;
        return (
          <div
            key={src}
            aria-hidden={!isActive}
            className="absolute inset-0"
            style={{
              opacity: isActive ? 1 : 0,
              transition: shouldReduceMotion ? "none" : "opacity 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              willChange: shouldReduceMotion ? undefined : "opacity",
              pointerEvents: isActive ? "auto" : "none",
            }}
          >
            <JourneyImage
              src={src}
              alt={`${stage.institution} — ${String(index + 1).padStart(2, "0")} / 02`}
              sizes="(max-width: 768px) 90vw, 560px"
              fit="adaptive"
              loading="eager"
            />
          </div>
        );
      })}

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
