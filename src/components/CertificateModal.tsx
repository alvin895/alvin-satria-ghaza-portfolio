"use client";

import { useEffect } from "react";
import { X, Award, CheckCircle2 } from "lucide-react";
import { CertificateItem } from "@/data/portfolioData";

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export default function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (certificate) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#191C20]/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl border border-[#D3CDC0] bg-[#F5F2EB] p-6 text-[#191C20] shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-[#52565E]">
              {certificate.issuer} • {certificate.issueDate}
            </span>
            <h3
              id="cert-modal-title"
              className="font-headline text-xl font-bold text-[#191C20]"
            >
              {certificate.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup preview sertifikat"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D3CDC0] bg-[#EDE9DF] text-[#191C20] transition hover:border-[#4F8CFF] hover:text-[#4F8CFF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Certificate Preview Placeholder / Container */}
        <div className="mt-5 flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-lg border border-[#D3CDC0] bg-[#EDE9DF] p-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#4F8CFF]/15 text-[#4F8CFF]">
            <Award className="h-8 w-8" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-headline text-sm font-semibold text-[#191C20]">
              Full-Resolution Certificate Preview Placeholder
            </p>
            <p className="font-body text-xs text-[#52565E] max-w-sm">
              Sematkan gambar scan sertifikat asli (.png / .jpg) atau file PDF ke dalam folder public/certificates.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#191C20]/5 px-3 py-1 font-mono text-xs text-[#52565E]">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#4F8CFF]" />
            <span>Verified Credential</span>
          </div>
        </div>

        {/* Skills Covered */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#D3CDC0] pt-4">
          <span className="font-mono text-xs text-[#52565E] self-center mr-1">
            Skills:
          </span>
          {certificate.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-sm border border-[#D3CDC0] bg-[#EDE9DF] px-2.5 py-1 font-mono text-xs text-[#191C20]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
