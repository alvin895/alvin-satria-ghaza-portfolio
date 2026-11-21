"use client";

import { useEffect, useRef } from "react";
import { X, Award, CheckCircle2, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { CertificateItem } from "@/data/portfolioData";

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export default function CertificateModal({
  certificate,
  onClose,
  onNext,
  onPrev,
}: CertificateModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && onNext) onNext();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
    };

    if (certificate) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      closeButtonRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [certificate, onClose, onNext, onPrev]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl border border-border-light bg-ivory p-6 sm:p-8 text-charcoal shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Navigation Arrows for Modal */}
        {onPrev && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous certificate"
            className="absolute -left-4 sm:-left-12 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-border-light bg-ivory text-charcoal shadow-md hover:border-orange hover:text-orange"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        {onNext && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Next certificate"
            className="absolute -right-4 sm:-right-12 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-border-light bg-ivory text-charcoal shadow-md hover:border-orange hover:text-orange"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}

        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              {certificate.issuer} • {certificate.issueDate}
            </span>
            <h3
              id="cert-modal-title"
              className="font-headline text-xl sm:text-2xl font-bold text-charcoal"
            >
              {certificate.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup preview sertifikat"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border-light bg-ivory-surface text-charcoal transition hover:border-orange hover:text-orange"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Certificate Preview Placeholder */}
        <div className="mt-6 flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-xl border border-border-light bg-ivory-surface p-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange/15 text-orange">
            <Award className="h-8 w-8 stroke-[1.5]" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-headline text-sm font-semibold text-charcoal">
              Full-Resolution Certificate Preview Placeholder
            </p>
            <p className="font-body text-xs text-ink-muted max-w-sm">
              Sematkan scan dokumen resmi (.png/.pdf) ke dalam folder <code className="text-orange">/public/certificates</code>
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-charcoal/5 px-3 py-1 font-mono text-xs text-ink-muted">
            <CheckCircle2 className="h-3.5 w-3.5 text-orange" />
            <span>Official Credential</span>
          </div>
        </div>

        {/* Skills Tag Row & Download */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-light pt-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-xs text-ink-muted mr-1">Skills:</span>
            {certificate.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-sm border border-border-light bg-ivory-surface px-2.5 py-1 font-mono text-[11px] text-charcoal"
              >
                {skill}
              </span>
            ))}
          </div>

          <a
            href={certificate.pdfUrl || "#"}
            download
            className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 font-body text-xs font-semibold text-ivory hover:bg-orange hover:text-charcoal transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
