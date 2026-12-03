"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import InfrastructureFallback from "./InfrastructureFallback";
import { WORKFLOW_NODES, type WorkflowNode } from "./InfrastructureScene";
import { useLanguage } from "@/i18n/LanguageProvider";
import { workflowPipelineTranslations } from "@/i18n/translations";

const InfrastructureScene = dynamic(() => import("./InfrastructureScene"), {
  ssr: false,
  loading: () => <InfrastructureFallback />,
});

export default function InfrastructureVisualization() {
  const { language, t } = useLanguage();
  const copy = workflowPipelineTranslations[language];
  const visualRef = useRef<HTMLDivElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [activeNode, setActiveNode] = useState<WorkflowNode | null>(null);
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null);
  const reducedMotion = useReducedMotion() === true;
  const workflowNodes = WORKFLOW_NODES.map((node, index) => ({
    ...node,
    label: copy.labels[index] ?? t.workflow.unknown,
    detail: copy.details[index] ?? t.workflow.unknown,
  }));

  useEffect(() => {
    const element = visualRef.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setIsNearViewport(true), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsNearViewport(entry?.isIntersecting === true),
      { rootMargin: "160px 0px" }
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      role="group"
      aria-label={copy.diagramTitle}
      className="relative w-[min(88vw,340px)] sm:w-[360px] lg:w-[390px]"
    >
      <div
        ref={visualRef}
        data-cursor-interactive={activeNode ? "" : undefined}
        className="relative aspect-square w-full"
      >
        {isNearViewport ? (
          <InfrastructureScene
            reducedMotion={reducedMotion}
            nodes={workflowNodes}
            onActive={setActiveNode}
            onSelect={setSelectedNode}
          />
        ) : (
          <InfrastructureFallback />
        )}
        <div className="pointer-events-none absolute inset-x-3 bottom-2 rounded-lg border border-border-dark bg-[#08090D]/95 px-3 py-2 text-center backdrop-blur-sm">
          <p className="font-mono text-[9px] uppercase tracking-wider text-[#FFB3AE]">
            {(selectedNode || activeNode)
              ? `${(selectedNode || activeNode)?.code} / ${(selectedNode || activeNode)?.label}`
              : copy.diagramTitle}
          </p>
          <p className="mt-1 text-[11px] leading-tight text-ivory-muted">
            {(selectedNode || activeNode)?.detail || copy.demo}
          </p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5" role="group" aria-label={copy.diagramTitle}>
        {workflowNodes.map((node) => (
          <button
            key={node.id}
            type="button"
            onClick={() => setSelectedNode(node)}
            className="min-w-0 truncate rounded-md border border-border-dark bg-surface px-1 py-2 font-mono text-[8px] text-ivory-muted hover:border-[#E5484D] hover:text-ivory"
          >
            {node.label}
          </button>
        ))}
      </div>
    </div>
  );
}
