"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import { logArchiveTranslations } from "@/i18n/translations";
import { useLanguage } from "@/i18n/LanguageProvider";

interface LogImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}

export default function LogImage({ src, alt, sizes, className = "object-cover" }: LogImageProps) {
  const { language } = useLanguage();
  const [failedSource, setFailedSource] = useState<string | null>(null);

  if (failedSource === src) {
    return (
      <div
        role="img"
        aria-label={`${alt}: ${logArchiveTranslations[language].imageNotAdded}`}
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#08090D] px-4 text-center"
      >
        <ImageOff className="h-7 w-7 text-[#E5484D]" aria-hidden="true" />
        <span className="font-mono text-[10px] text-ivory-muted">
          {logArchiveTranslations[language].imageNotAdded}
        </span>
        <code className="max-w-full break-all font-mono text-[9px] text-ivory-muted/70">{src}</code>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized
      className={className}
      onError={() => setFailedSource(src)}
    />
  );
}
