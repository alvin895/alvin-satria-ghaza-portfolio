"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  Award,
  ExternalLink,
  FileText,
  FolderKanban,
  FlaskConical,
} from "lucide-react";
import { siCisco, siGithub, siRedhat, siTplink } from "simple-icons";
import {
  availableLogContent,
  type CertificateCategory,
  type CertificateIssuerLogo,
  type CertificateItem,
  type ProjectItem,
} from "@/data/portfolioData";
import { logArchiveTranslations } from "@/i18n/translations";
import { useLanguage } from "@/i18n/LanguageProvider";
import Reveal from "./motion/Reveal";
import CertificateModal from "./CertificateModal";
import HorizontalCarousel from "./log/HorizontalCarousel";
import PdfPagePreview from "./log/PdfPagePreview";

type LogCategory = "certificates" | "projects" | "learning";
type FileStatus = "checking" | "available" | "missing" | "error";
type CertificateFilter = "all" | CertificateCategory;

const simpleIssuerLogos: Partial<Record<CertificateIssuerLogo, typeof siCisco>> = {
  cisco: siCisco,
  redhat: siRedhat,
  tplink: siTplink,
};

const imageIssuerLogos: Partial<
  Record<
    CertificateIssuerLogo,
    {
      src: string;
      width: number;
      height: number;
      containerClassName: string;
      imageClassName: string;
    }
  >
> = {
  aws: {
    src: "/images/logos/aws-logo.png",
    width: 24,
    height: 13,
    containerClassName: "w-6",
    imageClassName: "h-auto w-6",
  },
  bnsp: {
    src: "/images/logos/bnsp-logo.webp",
    width: 16,
    height: 16,
    containerClassName: "w-4 rounded-full bg-white p-0.5",
    imageClassName: "h-full w-full",
  },
  komdigi: {
    src: "/images/logos/komdigi-logo.svg",
    width: 22,
    height: 16,
    containerClassName: "w-5 rounded-sm bg-white p-0.5",
    imageClassName: "h-auto w-4",
  },
  pnp: {
    src: "/images/logos/pnp-logo.svg",
    width: 16,
    height: 18,
    containerClassName: "w-4",
    imageClassName: "h-4 w-auto",
  },
  tahfiz: {
    src: "/images/logos/logo-tahfiz.png",
    width: 16,
    height: 15,
    containerClassName: "w-4",
    imageClassName: "h-4 w-auto",
  },
  wisudaTahfizPondok: {
    src: "/images/logos/logo-wisuda-tahfiz-pondok.png",
    width: 16,
    height: 18,
    containerClassName: "w-4",
    imageClassName: "h-4 w-auto",
  },
};

function isLocalPublicPath(path: string) {
  return path.startsWith("/") && !path.startsWith("//");
}

function usePublicFileStatuses(paths: string[]) {
  const pathKey = [...new Set(paths.filter(isLocalPublicPath))].sort().join("\u0000");
  const [statuses, setStatuses] = useState<Record<string, FileStatus>>({});

  useEffect(() => {
    const pathsToCheck = pathKey ? pathKey.split("\u0000") : [];
    if (pathsToCheck.length === 0) return;

    const controller = new AbortController();
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      const checkPath = async (path: string) => {
        try {
          const response = await fetch(path, {
            method: "HEAD",
            cache: "no-store",
            signal: controller.signal,
          });
          if (controller.signal.aborted) return;

          if (!response.ok && response.status !== 404) {
            console.error(`Could not check LOG asset "${path}": HTTP ${response.status}`);
          }

          setStatuses((current) => ({
            ...current,
            [path]: response.ok ? "available" : response.status === 404 ? "missing" : "error",
          }));
        } catch (error) {
          if (controller.signal.aborted) return;
          console.error(`Could not check LOG asset "${path}".`, error);
          setStatuses((current) => ({ ...current, [path]: "error" }));
        }
      };

      void Promise.all(pathsToCheck.map(checkPath));
    };

    if (document.documentElement.dataset.introReady === "true") {
      start();
    } else {
      window.addEventListener("portfolio:intro-complete", start, { once: true });
    }

    return () => {
      window.removeEventListener("portfolio:intro-complete", start);
      controller.abort();
    };
  }, [pathKey]);

  return statuses;
}

function getFileStatus(path: string | undefined, statuses: Record<string, FileStatus>) {
  if (!path || path === "#") return undefined;
  return isLocalPublicPath(path) ? statuses[path] ?? "checking" : "available";
}

function getFileStatusLabel(status: FileStatus, messages: (typeof logArchiveTranslations)["en"]) {
  if (status === "checking") return messages.checkingFile;
  if (status === "error") return messages.fileCheckFailed;
  return messages.pdfUnavailable;
}

function CertificateCard({
  certificate,
  fileStatus,
  messages,
  direction,
  language,
  previewLabel,
  onPreview,
}: {
  certificate: CertificateItem;
  fileStatus?: FileStatus;
  messages: (typeof logArchiveTranslations)["en"];
  direction: "ltr" | "rtl";
  language: keyof typeof logArchiveTranslations;
  previewLabel: string;
  onPreview: (button: HTMLButtonElement) => void;
}) {
  const status = fileStatus ?? "missing";
  const [previewAspectRatio, setPreviewAspectRatio] = useState(1.414);
  const updatePreviewAspectRatio = useCallback((aspectRatio: number) => {
    if (Number.isFinite(aspectRatio) && aspectRatio > 0) setPreviewAspectRatio(aspectRatio);
  }, []);
  const description = certificate.description?.[language];
  const categoryLabel = messages.certificateCategories[certificate.category];
  const simpleIssuerLogo = certificate.issuerLogo
    ? simpleIssuerLogos[certificate.issuerLogo]
    : undefined;
  const imageIssuerLogo = certificate.issuerLogo
    ? imageIssuerLogos[certificate.issuerLogo]
    : undefined;

  return (
    <article
      dir={direction}
      className="flex h-full gap-3 rounded-2xl border border-border-dark bg-surface p-3.5 transition-colors hover:border-[#E5484D]/60 sm:gap-4 sm:p-4"
    >
      <div className="flex shrink-0 flex-col items-center justify-center gap-2">
        <div
          style={{ aspectRatio: String(previewAspectRatio) }}
          className="relative flex w-[92px] items-center justify-center overflow-hidden rounded-lg border border-border-dark bg-[#08090D] sm:w-[112px]"
        >
          {status === "available" ? (
            <PdfPagePreview
              source={certificate.pdfPath}
              title={certificate.title}
              targetWidth={240}
              containerClassName="absolute inset-0"
              canvasClassName="h-full w-full object-contain"
              loadingLabel={messages.checkingFile}
              errorLabel={messages.fileCheckFailed}
              onAspectRatioChange={updatePreviewAspectRatio}
            />
          ) : (
            <FileText className="h-7 w-7 text-[#E5484D]" aria-hidden="true" />
          )}
          <button
            type="button"
            onClick={(event) => onPreview(event.currentTarget)}
            aria-label={`${previewLabel}: ${certificate.title}`}
            className="absolute inset-0 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5484D]"
          >
            <span className="sr-only">{previewLabel}</span>
          </button>
        </div>
        <span className="font-mono text-[9px] text-ivory-muted">{previewLabel}</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex min-w-0 items-center gap-2">
          {simpleIssuerLogo && (
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0"
              fill={`#${simpleIssuerLogo.hex}`}
              aria-hidden="true"
            >
              <path d={simpleIssuerLogo.path} />
            </svg>
          )}
          {imageIssuerLogo && (
            <span
              className={`flex h-4 shrink-0 items-center justify-center ${imageIssuerLogo.containerClassName}`}
            >
              <Image
                src={imageIssuerLogo.src}
                alt=""
                width={imageIssuerLogo.width} height={imageIssuerLogo.height} className={`object-contain ${imageIssuerLogo.imageClassName}`}
              />
            </span>
          )}
          {certificate.issuer && (
            <span className="min-w-0 truncate font-mono text-[10px] text-[#FF9A9F]">
              {certificate.issuer}
            </span>
          )}
        </div>
        <h3 className="mt-2 line-clamp-3 font-headline text-sm font-bold leading-snug text-ivory sm:text-base">
          {certificate.title}
        </h3>
        <span className="mt-2 w-fit rounded-full border border-[#E5484D]/30 bg-[#E5484D]/5 px-2 py-1 font-mono text-[9px] text-[#FF9A9F]">
          {categoryLabel}
        </span>
        {certificate.issueDate && (
          <p className="mt-2 font-mono text-[9px] text-ivory-muted">
            {messages.issued}: {certificate.issueDate}
          </p>
        )}
        {certificate.eventDate && (
          <p className="mt-2 font-mono text-[9px] text-ivory-muted">
            {messages.eventDate}: {certificate.eventDate}
          </p>
        )}
        {description && (
          <p className="mt-2 line-clamp-2 text-[10px] leading-relaxed text-ivory-muted">{description}</p>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
        {status === "available" ? (
          <a
            href={certificate.pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E5484D] px-2.5 py-1.5 font-mono text-[9px] font-semibold text-[#101216] transition-colors hover:bg-[#FF6B73] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5484D]"
          >
            <FileText className="h-3 w-3" aria-hidden="true" />
            {messages.viewCertificate}
          </a>
        ) : (
          <span
            aria-live="polite"
            className="inline-flex items-center gap-1.5 rounded-full border border-border-dark px-2.5 py-1.5 font-mono text-[9px] text-ivory-muted"
          >
            <FileText className="h-3 w-3 text-[#E5484D]" aria-hidden="true" />
            {getFileStatusLabel(status, messages)}
          </span>
        )}
        {certificate.credentialUrl && (
          <a
            href={certificate.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-1 py-1.5 font-mono text-[9px] text-ivory-muted transition-colors hover:text-[#E5484D]"
          >
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
            {messages.viewCredential}
          </a>
        )}
        </div>
      </div>
    </article>
  );
}

function ProjectCard({
  project,
  messages,
  direction,
}: {
  project: ProjectItem;
  messages: (typeof logArchiveTranslations)["en"];
  direction: "ltr" | "rtl";
}) {
  return (
    <a
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} — ${messages.githubRepository}`}
      dir={direction}
      className="group flex h-full flex-col rounded-2xl border border-border-dark bg-surface p-5 text-start transition-colors hover:border-[#E5484D]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5484D]"
    >
      <span className="font-mono text-[10px] text-[#FF9A9F]">{project.repositoryName}</span>
      <h3 className="mt-4 font-headline text-lg font-bold text-ivory">{project.title}</h3>
      {project.description && (
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ivory-muted">
          {project.description}
        </p>
      )}
      {project.technologies && project.technologies.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-border-dark bg-[#08090D] px-2 py-1 font-mono text-[10px] text-ivory-muted"
            >
              {technology}
            </span>
          ))}
        </div>
      )}
      <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-[#E5484D] px-3 py-2 font-mono text-[10px] font-semibold text-[#101216] transition-colors group-hover:bg-[#FF6B73]">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill={`#${siGithub.hex}`} aria-hidden="true">
          <path d={siGithub.path} />
        </svg>
        {messages.githubRepository}
        <ExternalLink className="h-3 w-3" aria-hidden="true" />
      </span>
    </a>
  );
}

function EmptyState({ children }: { children: string }) {
  return (
    <div
      role="status"
      className="flex min-h-40 items-center justify-center rounded-2xl border border-dashed border-border-dark bg-surface/40 px-6 text-center font-body text-sm text-ivory-muted"
    >
      {children}
    </div>
  );
}

export default function LogSection() {
  const { t, language } = useLanguage();
  const messages = logArchiveTranslations[language];
  const reducedMotion = useReducedMotion() === true;
  const direction = language === "ar" ? "rtl" : "ltr";
  const [category, setCategory] = useState<LogCategory>("certificates");
  const [certificateFilter, setCertificateFilter] = useState<CertificateFilter>("all");
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const previewTriggerRef = useRef<HTMLButtonElement | null>(null);
  const { certificates, projects, learning } = availableLogContent;
  const fileStatuses = usePublicFileStatuses(certificates.map((certificate) => certificate.pdfPath));
  const visibleCertificates =
    certificateFilter === "all"
      ? certificates
      : certificates.filter((certificate) => certificate.category === certificateFilter);
  const selectedCertificateIndex = selectedCertificate
    ? certificates.findIndex((certificate) => certificate.id === selectedCertificate.id)
    : -1;
  const selectedCertificateStatus = selectedCertificate
    ? getFileStatus(selectedCertificate.pdfPath, fileStatuses)
    : undefined;
  const closeCertificateModal = useCallback(() => {
    setSelectedCertificate(null);
    previewTriggerRef.current?.focus();
  }, []);

  useEffect(() => {
    const resetCategoryOnNavigation = () => {
      if (window.location.hash === "#log") setCategory("certificates");
    };
    window.addEventListener("hashchange", resetCategoryOnNavigation);
    return () => window.removeEventListener("hashchange", resetCategoryOnNavigation);
  }, []);

  const panelInitial = reducedMotion ? false : { opacity: 0, y: 8 };
  const panelExit = reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 };
  const categoryItems = [
    { id: "certificates" as const, label: t.log.certificates, icon: Award },
    { id: "projects" as const, label: t.log.projects, icon: FolderKanban },
    { id: "learning" as const, label: t.log.learning, icon: FlaskConical },
  ];
  const certificateFilters: { id: CertificateFilter; label: string }[] = [
    { id: "all", label: messages.certificateFilters.all },
    {
      id: "networkingSecurity",
      label: messages.certificateFilters.networkingSecurity,
    },
    { id: "cloudDevops", label: messages.certificateFilters.cloudDevops },
    { id: "programming", label: messages.certificateFilters.programming },
    { id: "language", label: messages.certificateFilters.language },
    { id: "achievements", label: messages.certificateFilters.achievements },
  ];

  return (
    <section
      id="log"
      className="scroll-mt-16 overflow-x-clip bg-charcoal bg-dotted-grid pt-20 pb-12 text-ivory sm:pb-16"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <Reveal>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ivory-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E5484D]" aria-hidden="true" />
            {t.log.label}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-section-title mt-3 font-headline font-bold">{t.log.title}</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory-muted">{messages.subtitle}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            role="tablist"
            aria-label={t.log.categorySelector}
            className="mx-auto mt-5 flex w-fit max-w-full flex-wrap justify-center gap-2 rounded-2xl border border-border-dark bg-surface p-2"
          >
            {categoryItems.map((item) => {
              const Icon = item.icon;
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  id={`log-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`log-panel-${item.id}`}
                  onClick={() => setCategory(item.id)}
                  className={`flex min-h-10 min-w-28 items-center justify-center gap-2 rounded-xl px-4 py-2 font-headline text-sm font-bold transition-colors ${
                    active
                      ? "bg-[#E5484D] text-[#101216]"
                      : "text-ivory-muted hover:bg-[#171A22] hover:text-ivory"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait" initial={false}>
          {category === "certificates" && (
            <motion.section
              key="certificates"
              id="log-panel-certificates"
              role="tabpanel"
              aria-labelledby="log-tab-certificates"
              tabIndex={0}
              initial={panelInitial}
              animate={{ opacity: 1, y: 0 }}
              exit={panelExit}
              transition={{ duration: reducedMotion ? 0 : 0.18 }}
              className="mt-5 outline-none"
            >
              {certificates.length > 0 ? (
                <>
                  <div className="mb-3 flex max-w-full flex-wrap items-center justify-between gap-3">
                    <div
                      role="group"
                      aria-label={t.log.certificates}
                      className="flex max-w-full flex-wrap gap-2"
                    >
                      {certificateFilters.map((filter) => (
                        <button
                          key={filter.id}
                          type="button"
                          aria-pressed={certificateFilter === filter.id}
                          onClick={() => setCertificateFilter(filter.id)}
                          className={`rounded-full border px-3 py-1.5 font-mono text-[10px] transition-colors ${
                            certificateFilter === filter.id
                              ? "border-[#E5484D] bg-[#E5484D] text-[#101216]"
                              : "border-border-dark bg-surface text-ivory-muted hover:border-[#E5484D]/60 hover:text-ivory"
                          }`}
                        >
                          {filter.label}
                        </button>
                      ))}
                    </div>
                    <span
                      aria-live="polite"
                      className="font-mono text-[10px] text-[#FF9A9F]"
                    >
                      {certificates.length} {t.log.certificates}
                    </span>
                  </div>
                  {visibleCertificates.length > 0 ? (
                    <HorizontalCarousel
                      label={t.log.certificates}
                      previousLabel={messages.previousCards}
                      nextLabel={messages.nextCards}
                      reducedMotion={reducedMotion}
                      rtl={direction === "rtl"}
                    >
                      {visibleCertificates.map((certificate, index) => (
                        <Reveal
                          key={certificate.id}
                          delay={Math.min(index * 0.04, 0.16)}
                          className="h-[250px] w-[min(84vw,390px)] max-w-[390px] shrink-0 snap-start sm:w-[360px]"
                          scale
                        >
                          <CertificateCard
                            certificate={certificate}
                            fileStatus={getFileStatus(certificate.pdfPath, fileStatuses)}
                            messages={messages}
                            direction={direction}
                            language={language}
                            previewLabel={t.log.certificatePreview}
                            onPreview={(button) => {
                              previewTriggerRef.current = button;
                              setSelectedCertificate(certificate);
                            }}
                          />
                        </Reveal>
                      ))}
                    </HorizontalCarousel>
                  ) : (
                    <EmptyState>{t.log.certificatesEmpty}</EmptyState>
                  )}
                </>
              ) : (
                <EmptyState>{t.log.certificatesEmpty}</EmptyState>
              )}
            </motion.section>
          )}

          {category === "projects" && (
            <motion.section
              key="projects"
              id="log-panel-projects"
              role="tabpanel"
              aria-labelledby="log-tab-projects"
              tabIndex={0}
              initial={panelInitial}
              animate={{ opacity: 1, y: 0 }}
              exit={panelExit}
              transition={{ duration: reducedMotion ? 0 : 0.18 }}
              className="mt-5 outline-none"
            >
              {projects.length > 0 ? (
                <HorizontalCarousel
                  label={t.log.projects}
                  previousLabel={messages.previousCards}
                  nextLabel={messages.nextCards}
                  reducedMotion={reducedMotion}
                  rtl={direction === "rtl"}
                >
                  {projects.map((project, index) => (
                    <Reveal
                      key={project.id}
                      delay={Math.min(index * 0.02, 0.12)}
                      className="h-[340px] w-[min(82vw,320px)] max-w-[320px] shrink-0 snap-start sm:w-[300px]"
                      scale
                    >
                      <ProjectCard
                        project={project}
                        messages={messages}
                        direction={direction}
                      />
                    </Reveal>
                  ))}
                </HorizontalCarousel>
              ) : (
                <EmptyState>{t.log.projectsEmpty}</EmptyState>
              )}
            </motion.section>
          )}

          {category === "learning" && (
            <motion.section
              key="learning"
              id="log-panel-learning"
              role="tabpanel"
              aria-labelledby="log-tab-learning"
              tabIndex={0}
              initial={panelInitial}
              animate={{ opacity: 1, y: 0 }}
              exit={panelExit}
              transition={{ duration: reducedMotion ? 0 : 0.18 }}
              className="mt-5 outline-none"
            >
              {learning.length > 0 ? (
                <>
                  <p className="mb-3 max-w-3xl text-sm leading-relaxed text-ivory-muted">
                    {messages.learningIntro}
                  </p>
                  <HorizontalCarousel
                    label={t.log.learning}
                    previousLabel={messages.previousCards}
                    nextLabel={messages.nextCards}
                    reducedMotion={reducedMotion}
                    rtl={direction === "rtl"}
                  >
                    {learning.map((technology, index) => (
                      <Reveal
                        key={technology.name}
                        delay={Math.min(index * 0.02, 0.12)}
                        className="w-[min(68vw,250px)] shrink-0 snap-start"
                        scale
                      >
                        <a
                          href={technology.documentationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${technology.name} — ${messages.officialDocumentation}`}
                          title={messages.officialDocumentation}
                          dir={direction}
                          className="group flex min-h-44 h-full flex-col justify-between rounded-2xl border border-border-dark bg-surface p-4 transition-colors hover:border-[#E5484D]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5484D]"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span
                              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E5484D]/20 bg-[#E5484D]/5"
                              aria-hidden="true"
                            >
                              <svg
                                viewBox="0 0 24 24"
                                className="h-7 w-7"
                                fill={`#${technology.logo.hex}`}
                              >
                                <path d={technology.logo.path} />
                              </svg>
                            </span>
                            <ExternalLink
                              className="h-4 w-4 shrink-0 text-ivory-muted transition-colors group-hover:text-[#E5484D]"
                              aria-hidden="true"
                            />
                          </div>
                          <div className="mt-5">
                            <p className="font-mono text-[9px] uppercase tracking-wider text-[#E5484D]">
                              {messages.learningGroups[technology.category]}
                            </p>
                            <h3 className="mt-1 font-headline text-sm font-bold text-ivory">
                              {technology.name}
                            </h3>
                          </div>
                        </a>
                      </Reveal>
                    ))}
                  </HorizontalCarousel>
                </>
              ) : (
                <EmptyState>{t.log.learningEmpty}</EmptyState>
              )}
            </motion.section>
          )}
        </AnimatePresence>

        {selectedCertificate && (
          <CertificateModal
            certificate={selectedCertificate}
            pdfStatus={selectedCertificateStatus ?? "missing"}
            onClose={closeCertificateModal}
            onNext={() => {
              if (selectedCertificateIndex < 0 || certificates.length === 0) return;
              setSelectedCertificate(
                certificates[(selectedCertificateIndex + 1) % certificates.length] ?? null,
              );
            }}
            onPrev={() => {
              if (selectedCertificateIndex < 0 || certificates.length === 0) return;
              setSelectedCertificate(
                certificates[(selectedCertificateIndex - 1 + certificates.length) % certificates.length] ??
                  null,
              );
            }}
          />
        )}

      </div>
    </section>
  );
}
