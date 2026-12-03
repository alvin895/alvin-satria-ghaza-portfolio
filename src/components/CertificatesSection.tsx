"use client";

import { useState, useRef, useEffect } from "react";
import { Award, Eye, Download, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { logArchiveTranslations } from "@/i18n/translations";
import { useLanguage } from "@/i18n/LanguageProvider";
import CertificateModal from "./CertificateModal";
import Reveal from "./motion/Reveal";
import TiltCard from "./motion/TiltCard";

export default function CertificatesSection() {
  const { certificates } = portfolioData;
  const { language } = useLanguage();
  const messages = logArchiveTranslations[language];
  const [selectedCertIndex, setSelectedCertIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pdfStatuses, setPdfStatuses] = useState<
    Record<string, "checking" | "available" | "missing" | "error">
  >({});

  const featuredCert = certificates.find((c) => c.featured) || certificates[0];
  const carouselCerts = certificates;

  useEffect(() => {
    const controller = new AbortController();
    const checkPdf = async (path: string) => {
      try {
        const response = await fetch(path, {
          method: "HEAD",
          cache: "no-store",
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        setPdfStatuses((current) => ({
          ...current,
          [path]: response.ok ? "available" : response.status === 404 ? "missing" : "error",
        }));
        if (!response.ok && response.status !== 404) {
          console.error(`Could not check certificate PDF "${path}": HTTP ${response.status}`);
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error(`Could not check certificate PDF "${path}".`, error);
        setPdfStatuses((current) => ({ ...current, [path]: "error" }));
      }
    };

    void Promise.all(certificates.map((certificate) => checkPdf(certificate.pdfPath)));
    return () => controller.abort();
  }, [certificates]);

  const handleOpenModal = (index: number, btnElement?: HTMLButtonElement) => {
    if (btnElement) triggerRef.current = btnElement;
    setSelectedCertIndex(index);
  };

  const handleCloseModal = () => {
    setSelectedCertIndex(null);
    triggerRef.current?.focus();
  };

  const handleNext = () => {
    if (selectedCertIndex !== null) {
      setSelectedCertIndex((selectedCertIndex + 1) % certificates.length);
    }
  };

  const handlePrev = () => {
    if (selectedCertIndex !== null) {
      setSelectedCertIndex(
        (selectedCertIndex - 1 + certificates.length) % certificates.length
      );
    }
  };

  const scrollCarousel = (direction: number) => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: direction * 360,
        behavior: "smooth",
      });
    }
  };

  const updateProgress = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(100);
    } else {
      setScrollProgress((scrollLeft / maxScroll) * 100);
    }
  };

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => el.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <section
      id="certificates"
      className="relative z-20 -mt-8 rounded-t-[36px] border-t border-border-light bg-ivory py-24 text-charcoal shadow-2xl"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Label */}
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            <span>04 / Credentials</span>
          </div>
        </Reveal>

        {/* Section Headline */}
        <Reveal delay={0.1}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mt-3 mb-16">
            <div>
              <h2 className="text-section-title font-headline font-bold text-charcoal text-balance">
                Verified <span className="font-serif italic font-normal text-orange">skills</span> &amp;{" "}
                official <span className="font-serif italic font-normal text-orange">credentials</span>.
              </h2>
              <p className="font-body text-base text-ink-muted mt-2 max-w-xl">
                Sertifikasi teknis yang memvalidasi kompetensi di bidang administrasi sistem, jaringan, dan cloud.
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Scroll certificates left"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border-light bg-ivory-surface text-charcoal transition hover:border-orange hover:text-orange shadow-sm"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Scroll certificates right"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border-light bg-ivory-surface text-charcoal transition hover:border-orange hover:text-orange shadow-sm"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Part 1: Featured Certificate Spotlight */}
        <Reveal delay={0.15}>
          <div className="mb-14 rounded-3xl border border-orange/40 bg-ivory-surface p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Thumbnail / Badge */}
              <div className="lg:col-span-5 aspect-[16/10] rounded-2xl border border-border-light bg-ivory flex flex-col items-center justify-center gap-3 p-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange/15 text-orange">
                  <Award className="h-8 w-8 stroke-[1.5]" />
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <span className="font-mono text-xs uppercase tracking-wider text-orange font-semibold">
                    FEATURED CREDENTIAL
                  </span>
                  <span className="font-body text-xs text-ink-muted">
                    {featuredCert.issuer}
                  </span>
                </div>
              </div>

              {/* Info & CTAs */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/10 px-3 py-1 font-mono text-xs font-semibold text-orange">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Verified</span>
                  </span>
                  {featuredCert.issueDate && (
                    <span className="font-mono text-xs text-ink-muted">{featuredCert.issueDate}</span>
                  )}
                </div>

                <h3 className="font-headline text-2xl sm:text-3xl font-bold text-charcoal">
                  {featuredCert.title}
                </h3>
                {featuredCert.description?.[language] && (
                  <p className="font-body text-sm text-ink-muted leading-relaxed">
                    {featuredCert.description[language]}
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(featuredCert.skills ?? []).map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-md bg-ivory border border-border-light font-mono text-xs text-charcoal"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border-light">
                  <button
                    type="button"
                    onClick={(e) => handleOpenModal(certificates.indexOf(featuredCert), e.currentTarget)}
                    className="inline-flex items-center gap-2 rounded-full bg-orange px-5 py-2.5 font-body text-xs font-semibold text-charcoal hover:opacity-95 transition-all shadow-sm"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Certificate</span>
                  </button>

                  {pdfStatuses[featuredCert.pdfPath] === "available" ? (
                    <a
                      href={featuredCert.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border-light bg-ivory px-5 py-2.5 font-body text-xs font-semibold text-charcoal hover:border-orange hover:text-orange transition-colors"
                    >
                      <Download className="h-4 w-4" />
                      <span>{messages.viewCertificate}</span>
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-ink-muted">
                      {pdfStatuses[featuredCert.pdfPath] === "checking"
                        ? messages.checkingFile
                        : messages.pdfUnavailable}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Part 2: Draggable/Snap Carousel */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {carouselCerts.map((cert, idx) => (
            <div
              key={cert.id}
              className="snap-start shrink-0 w-[300px] sm:w-[350px] flex flex-col"
            >
              <TiltCard className="h-full">
                <article className="rounded-2xl bg-ivory-surface border border-border-light p-6 flex flex-col justify-between gap-6 h-full transition-colors hover:border-orange shadow-sm">
                  <div className="flex flex-col gap-4">
                    {/* Thumbnail preview button */}
                    <button
                      type="button"
                      onClick={(e) => handleOpenModal(idx, e.currentTarget)}
                      aria-label={`Preview credential ${cert.title}`}
                      className="group w-full aspect-[16/10] rounded-xl bg-ivory border border-border-light flex flex-col items-center justify-center gap-2 p-4 hover:border-orange transition-colors cursor-pointer text-center"
                    >
                      <Award className="h-8 w-8 text-ink-muted group-hover:text-orange transition-colors stroke-[1.5]" />
                      <span className="font-mono text-[11px] text-ink-muted">
                        DOCUMENT PREVIEW
                      </span>
                    </button>

                    <header className="flex flex-col gap-1">
                      <span className="font-mono text-xs text-ink-muted">
                        {[cert.issuer, cert.issueDate].filter(Boolean).join(" • ")}
                      </span>
                      <h4 className="font-headline text-base font-bold text-charcoal">
                        {cert.title}
                      </h4>
                    </header>

                    {cert.description?.[language] && (
                      <p className="font-body text-xs text-ink-muted leading-relaxed line-clamp-3">
                        {cert.description[language]}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-1 pt-1">
                      {(cert.skills ?? []).slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded-sm bg-ivory border border-border-light font-mono text-[10px] text-ink-muted"
                        >
                          {s}
                        </span>
                      ))}
                      {(cert.skills ?? []).length > 3 && (
                        <span className="px-2 py-0.5 rounded-sm bg-ivory border border-border-light font-mono text-[10px] text-orange">
                          +{(cert.skills ?? []).length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  <footer className="flex items-center justify-between pt-4 border-t border-border-light">
                    <button
                      type="button"
                      onClick={(e) => handleOpenModal(idx, e.currentTarget)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-charcoal hover:text-orange transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview</span>
                    </button>

                    {pdfStatuses[cert.pdfPath] === "available" ? (
                      <a
                        href={cert.pdfPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-orange transition-colors"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>{messages.viewCertificate}</span>
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] text-ink-muted">
                        {pdfStatuses[cert.pdfPath] === "checking"
                          ? messages.checkingFile
                          : messages.pdfUnavailable}
                      </span>
                    )}
                  </footer>
                </article>
              </TiltCard>
            </div>
          ))}
        </div>

        {/* Carousel Progress Bar */}
        <div className="mt-4 flex items-center justify-center">
          <div className="h-1 w-48 rounded-full bg-border-light overflow-hidden">
            <div
              className="h-full bg-orange transition-all duration-150"
              style={{ width: `${Math.max(15, scrollProgress)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selectedCertIndex !== null && (
        <CertificateModal
          certificate={certificates[selectedCertIndex]}
          pdfStatus={pdfStatuses[certificates[selectedCertIndex].pdfPath] ?? "checking"}
          onClose={handleCloseModal}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      )}
    </section>
  );
}
