"use client";

import { useEffect, useRef } from "react";

export interface MilestoneItem {
  year: string;
  title: string;
  desc: string;
}

export default function JourneyTimeline({
  milestones,
}: {
  milestones: MilestoneItem[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      if (progressLineRef.current) {
        progressLineRef.current.style.transform = "scaleY(1)";
      }
      nodeRefs.current.forEach((node) => {
        if (node) node.dataset.reached = "true";
      });
      return;
    }

    let rafId = 0;

    const updateTimeline = () => {
      rafId = 0;
      const container = containerRef.current;
      const line = progressLineRef.current;
      if (!container || !line) return;

      const rect = container.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.68;
      const raw = (triggerY - rect.top) / Math.max(rect.height, 1);
      const progress = Math.min(Math.max(raw, 0), 1);

      line.style.transform = `scaleY(${progress.toFixed(4)})`;

      nodeRefs.current.forEach((node) => {
        if (!node) return;
        const nodeRect = node.getBoundingClientRect();
        const nodeMid = nodeRect.top + 28;
        node.dataset.reached = nodeMid <= triggerY ? "true" : "false";
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateTimeline);
      }
    };

    updateTimeline();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Vertical Track Spine: left edge on mobile, center axis on desktop */}
      <div
        aria-hidden="true"
        className="absolute top-3 bottom-3 left-5 lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-hairline rounded-full overflow-hidden"
      >
        <div
          ref={progressLineRef}
          className="w-full h-full origin-top bg-gradient-to-b from-[#FB5802] via-[#FF7830] to-[#FFB07C]"
          style={{ transform: "scaleY(0)", willChange: "transform" }}
        />
      </div>

      <div className="space-y-8 lg:space-y-10">
        {milestones.map((m, idx) => {
          const isLeft = idx % 2 === 0;
          return (
            <div
              key={m.year}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              data-reached="false"
              className="timeline-node relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-14 items-start pl-14 lg:pl-0"
            >
              {/* Glowing Milestone Node Dot */}
              <div
                aria-hidden="true"
                className="timeline-dot absolute left-5 lg:left-1/2 top-7 -translate-x-1/2 w-4 h-4 rounded-full bg-page border-2 border-hairline-strong transition-all duration-300 z-10"
              />

              {/* Alternating Card Placement on Desktop */}
              <div
                className={
                  isLeft
                    ? "lg:col-start-1 lg:text-right"
                    : "lg:col-start-2 lg:text-left"
                }
              >
                <div className="timeline-card rounded-[20px] bg-surface border border-hairline p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5">
                  <div
                    className={`flex items-center gap-3 mb-2.5 ${
                      isLeft ? "lg:justify-end" : "lg:justify-start"
                    }`}
                  >
                    <span className="editorial-serif text-3xl sm:text-4xl text-brand leading-none tabular-nums">
                      {m.year}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-soft text-brand text-[10px] font-semibold uppercase tracking-[0.16em]">
                      Stage 0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-ink mb-2">
                    {m.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
