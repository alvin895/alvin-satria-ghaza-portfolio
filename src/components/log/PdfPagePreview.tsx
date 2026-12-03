"use client";

import { useEffect, useRef, useState } from "react";
import { FileText } from "lucide-react";
import type { PDFDocumentLoadingTask, RenderTask } from "pdfjs-dist";

interface PdfPagePreviewProps {
  source: string;
  title: string;
  targetWidth: number;
  containerClassName: string;
  canvasClassName: string;
  loadingLabel: string;
  errorLabel: string;
  onAspectRatioChange?: (aspectRatio: number) => void;
}

type PreviewStatus = "waiting" | "loading" | "ready" | "error";

export default function PdfPagePreview({
  source,
  title,
  targetWidth,
  containerClassName,
  canvasClassName,
  loadingLabel,
  errorLabel,
  onAspectRatioChange,
}: PdfPagePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [status, setStatus] = useState<PreviewStatus>("waiting");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const Observer = window.IntersectionObserver;
    if (typeof Observer !== "function") {
      const timeoutId = window.setTimeout(() => setIsNearViewport(true), 0);
      return () => window.clearTimeout(timeoutId);
    }

    const observer = new Observer(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "160px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isNearViewport) return;

    let cancelled = false;
    let loadingTask: PDFDocumentLoadingTask | undefined;
    let renderTask: RenderTask | undefined;

    const renderFirstPage = async () => {
      setStatus("loading");

      try {
        const pdfjs = await import("pdfjs-dist");
        if (cancelled) return;

        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        loadingTask = pdfjs.getDocument({ url: source });
        const document = await loadingTask.promise;
        if (cancelled) return;

        const page = await document.getPage(1);
        const baseViewport = page.getViewport({ scale: 1 });
        onAspectRatioChange?.(baseViewport.width / baseViewport.height);

        const viewport = page.getViewport({ scale: targetWidth / baseViewport.width });
        const outputScale = Math.min(window.devicePixelRatio || 1, 2);
        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;

        canvas.width = Math.ceil(viewport.width * outputScale);
        canvas.height = Math.ceil(viewport.height * outputScale);
        renderTask = page.render({
          canvas,
          viewport,
          transform: outputScale === 1 ? undefined : [outputScale, 0, 0, outputScale, 0, 0],
          background: "#ffffff",
        });
        await renderTask.promise;

        if (!cancelled) setStatus("ready");
      } catch (error) {
        if (cancelled) return;
        console.error(`Could not render certificate PDF "${source}".`, error);
        setStatus("error");
      } finally {
        if (loadingTask) {
          const task = loadingTask;
          loadingTask = undefined;
          try {
            await task.destroy();
          } catch (error) {
            if (!cancelled) {
              console.error(`Could not release certificate PDF "${source}".`, error);
            }
          }
        }
      }
    };

    void renderFirstPage();

    return () => {
      cancelled = true;
      renderTask?.cancel();
      if (loadingTask) {
        void loadingTask.destroy().catch((error: unknown) => {
          if (!cancelled) {
            console.error(`Could not release certificate PDF "${source}".`, error);
          }
        });
      }
    };
  }, [isNearViewport, onAspectRatioChange, source, targetWidth]);

  return (
    <div
      ref={containerRef}
      className={containerClassName}
      aria-busy={status === "waiting" || status === "loading"}
    >
      <canvas
        ref={canvasRef}
        aria-label={`${title} — first page`}
        className={canvasClassName}
        style={{ visibility: status === "ready" ? "visible" : "hidden" }}
      />
      {status !== "ready" && (
        <div
          role={status === "error" ? "status" : undefined}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#08090D] px-3 text-center"
        >
          <FileText className="h-7 w-7 text-[#E5484D]" aria-hidden="true" />
          <span className={status === "error" ? "font-mono text-[10px] text-ivory-muted" : "sr-only"}>
            {status === "error" ? errorLabel : loadingLabel}
          </span>
        </div>
      )}
    </div>
  );
}
