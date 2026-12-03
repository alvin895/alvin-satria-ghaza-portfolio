"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { ImageOff } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";

type JourneyImageFit = "contain" | "adaptive";
type ImageOrientation = "landscape" | "portrait" | null;

interface JourneyImageProps {
  src: string;
  alt: string;
  sizes?: string;
  fit?: JourneyImageFit;
  loading?: "lazy" | "eager";
}

export default function JourneyImage({
  src,
  alt,
  sizes = "(max-width: 768px) 80vw, 560px",
  fit = "contain",
  loading = "lazy",
}: JourneyImageProps) {
  const { t } = useLanguage();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [orientation, setOrientation] = useState<ImageOrientation>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useLayoutEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth > 0) {
      const isPortrait = image.naturalHeight > image.naturalWidth * 0.9;
      setOrientation(isPortrait ? "portrait" : "landscape");
    }
  }, [src]);

  if (failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={`${alt}. ${t.journey.gallery.photoNotAdded}`}
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface-raised p-4 text-center"
      >
        <ImageOff aria-hidden="true" className="h-6 w-6 text-[#E5484D]" />
        <span className="font-body text-xs text-ivory-muted">
          {t.journey.gallery.photoNotAdded}
        </span>
        <span className="font-mono text-[10px] leading-relaxed text-[#E5484D] [overflow-wrap:anywhere]">
          {t.journey.gallery.photoPathLabel} {src}
        </span>
      </div>
    );
  }

  if (fit === "contain") {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized
        onError={() => setFailedSrc(src)}
        className="object-contain"
      />
    );
  }

  const handleLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const image = event.currentTarget;
    const isPortrait = image.naturalHeight > image.naturalWidth * 0.9;
    setOrientation(isPortrait ? "portrait" : "landscape");
  };

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#10141D]">
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        fill
        sizes={sizes}
        unoptimized
        onError={() => setFailedSrc(src)}
        className="scale-125 object-cover object-center opacity-100 pointer-events-none"
        style={{ filter: "blur(20px)" }}
        loading={loading}
        decoding="async"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[#08090D]/30"
      />
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized
        loading={loading}
        decoding="async"
        onLoad={handleLoad}
        onError={() => setFailedSrc(src)}
        ref={imageRef}
        data-journey-image
        className={
          orientation === "landscape"
            ? "object-cover object-center"
            : "object-contain object-center"
        }
      />
    </div>
  );
}
