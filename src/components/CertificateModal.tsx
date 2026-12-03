"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, ExternalLink, FileText, X } from "lucide-react";
import type { CertificateItem } from "@/data/portfolioData";
import { logArchiveTranslations } from "@/i18n/translations";
import { useLanguage } from "@/i18n/LanguageProvider";
import PdfPagePreview from "./log/PdfPagePreview";

type PdfStatus = "checking" | "available" | "missing" | "error";

interface CertificateModalProps {
  certificate: CertificateItem | null;
  pdfStatus?: PdfStatus;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export default function CertificateModal({
  certificate,
  pdfStatus = "missing",
  onClose,
  onNext,
  onPrev,
}: CertificateModalProps) {
  const { t, language } = useLanguage();
  const messages = logArchiveTranslations[language];
  const reducedMotion = useReducedMotion() === true;
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogContentRef = useRef<HTMLDivElement>(null);
  const date = certificate?.issueDate ?? certificate?.eventDate;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight" && onNext) onNext();
      if (event.key === "ArrowLeft" && onPrev) onPrev();
      if (event.key === "Tab") {
        const focusableElements =
          dialogContentRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
          );
        if (!focusableElements?.length) {
          event.preventDefault();
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (!dialogContentRef.current?.contains(document.activeElement)) {
          event.preventDefault();
          (event.shiftKey ? lastElement : firstElement)?.focus();
        } else if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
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

  const hasPdf = Boolean(certificate.pdfPath);
  const pendingMessage =
    pdfStatus === "checking"
      ? messages.checkingFile
      : pdfStatus === "error"
        ? messages.fileCheckFailed
        : messages.pdfUnavailable;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0 : 0.18 }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#08090D]/90 p-4 text-ivory backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <motion.div
        ref={dialogContentRef}
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.18 }}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border-dark bg-surface p-5 shadow-2xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        {onPrev && (
          <button
            type="button"
            onClick={onPrev}
            aria-label={t.modal.previous}
            className="absolute start-2 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory shadow-md transition-colors hover:border-[#E5484D] sm:start-4"
          >
            <ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
          </button>
        )}
        {onNext && (
          <button
            type="button"
            onClick={onNext}
            aria-label={t.modal.next}
            className="absolute end-14 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory shadow-md transition-colors hover:border-[#E5484D] sm:end-16"
          >
            <ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
          </button>
        )}

        <div className="flex items-start justify-between gap-4 pe-20">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-mono text-xs uppercase tracking-wider text-ivory-muted">
              {certificate.issuer ?? ""}
              {date ? `${certificate.issuer ? " • " : ""}${date}` : ""}
              {` • ${messages.certificateCategories[certificate.category]}`}
            </span>
            <h2 id="cert-modal-title" className="font-headline text-xl font-bold text-ivory sm:text-2xl">
              {certificate.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-dark bg-surface text-ivory transition-colors hover:border-[#E5484D]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mx-auto mt-5 flex max-h-[65vh] min-h-40 w-full max-w-[420px] items-center justify-center overflow-hidden rounded-xl border border-border-dark bg-[#08090D] sm:mt-6">
          {pdfStatus === "available" && hasPdf ? (
            <PdfPagePreview
              source={certificate.pdfPath}
              title={certificate.title}
              targetWidth={1200}
              containerClassName="relative flex max-h-[65vh] min-h-40 w-full max-w-[420px] items-center justify-center"
              canvasClassName="block h-auto max-h-[65vh] w-auto max-w-full object-contain"
              loadingLabel={messages.checkingFile}
              errorLabel={messages.fileCheckFailed}
            />
          ) : (
            <div className="flex flex-col items-center gap-3 px-5 py-8 text-center">
              <FileText className="h-12 w-12 text-[#E5484D]" aria-hidden="true" />
              <p className="font-headline text-sm font-semibold text-ivory">
                {certificate.pdfPath ? pendingMessage : t.modal.previewPlaceholder}
              </p>
              {hasPdf && pdfStatus !== "available" && (
                <code className="max-w-full break-all font-mono text-xs text-ivory-muted">
                  {certificate.pdfPath}
                </code>
              )}
            </div>
          )}
        </div>

        {hasPdf && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-dark pt-4">
            {hasPdf && pdfStatus === "available" ? (
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={certificate.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-dark px-3 py-2 font-mono text-[10px] text-ivory transition-colors hover:border-[#E5484D]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.modal.openPdf}
                </a>
                <a
                  href={certificate.pdfPath}
                  download
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E5484D] px-3 py-2 font-mono text-[10px] font-semibold text-[#101216] transition-colors hover:bg-[#FF6B73]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  {messages.download}
                </a>
              </div>
            ) : hasPdf ? (
              <span aria-live="polite" className="font-mono text-[10px] text-ivory-muted">
                {pendingMessage}
              </span>
            ) : null}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
