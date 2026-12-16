"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PROJECTS, PROJECT_CATEGORIES, type ProjectCaseStudy } from "@/data/projects";
import Reveal from "@/components/Reveal";

const HOME_TABS: ProjectCaseStudy[] = PROJECT_CATEGORIES.map((cat) =>
  PROJECTS.find((p) => p.category === cat)
).filter((p): p is ProjectCaseStudy => Boolean(p));

export default function FeaturedProjectsTabs() {
  const [activeSlug, setActiveSlug] = useState(HOME_TABS[0].slug);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pillRef = useRef<HTMLDivElement>(null);

  const activeIndex = Math.max(
    HOME_TABS.findIndex((p) => p.slug === activeSlug),
    0
  );
  const current = HOME_TABS[activeIndex] ?? HOME_TABS[0];

  useEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[activeIndex];
      const pill = pillRef.current;
      if (!btn || !pill) return;
      pill.style.width = `${btn.offsetWidth}px`;
      pill.style.transform = `translate3d(${btn.offsetLeft}px, 0, 0)`;
      pill.style.opacity = "1";
    };

    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [activeIndex]);

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center text-center gap-5 mb-10">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Selected Portfolio
            </p>
            <h2 className="editorial-h2 text-[36px] sm:text-[52px] text-ink">
              Featured projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm font-medium text-ink hover:text-brand border-b border-hairline-strong hover:border-brand pb-0.5 inline-flex items-center gap-1.5 transition-colors"
          >
            <span>View all projects</span>
            <span>→</span>
          </Link>
        </Reveal>

        {/* Framer-style Segmented Tab Bar with Smooth Sliding Pill */}
        <div className="relative p-1.5 rounded-[14px] bg-surface border border-hairline flex items-center gap-1.5 overflow-x-auto scrollbar-hide mb-6">
          <div
            ref={pillRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              transition:
                "transform 340ms cubic-bezier(0.22, 1, 0.36, 1), width 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease",
              willChange: "transform, width",
            }}
            className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-[10px] bg-elevated border border-hairline shadow-xs overflow-hidden"
          >
            <span className="absolute left-4 right-4 bottom-0 h-[2px] rounded-t-full bg-brand" />
          </div>

          {HOME_TABS.map((project, idx) => {
            const active = project.slug === current.slug;
            return (
              <button
                key={project.slug}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => setActiveSlug(project.slug)}
                className={`relative z-10 flex-1 min-w-[130px] px-4 py-2.5 rounded-[10px] text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap ${
                  active ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                    active ? "bg-brand" : "bg-hairline-strong"
                  }`}
                />
                <span>{project.category}</span>
              </button>
            );
          })}
        </div>

        {/* Active Project Split Card with Staggered Cascade */}
        <div
          key={current.slug}
          className="rounded-[22px] bg-surface border border-hairline overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Copy */}
          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div
                className="stagger-item flex flex-wrap items-center gap-2.5 text-xs mb-4"
                style={{ "--stagger-delay": "0ms" } as React.CSSProperties}
              >
                <span className="font-semibold text-brand">
                  {current.subsidiaryName}
                </span>
                <span className="text-ink-muted">&middot;</span>
                <span className="text-ink-muted">{current.location}</span>
              </div>

              <h3
                className="stagger-item editorial-h2 text-[30px] sm:text-[38px] text-ink mb-4"
                style={{ "--stagger-delay": "55ms" } as React.CSSProperties}
              >
                {current.title}
              </h3>

              <p
                className="stagger-item text-sm sm:text-[15px] text-ink-secondary leading-relaxed mb-6"
                style={{ "--stagger-delay": "110ms" } as React.CSSProperties}
              >
                {current.summary}
              </p>

              <ul
                className="stagger-item space-y-2.5 mb-8"
                style={{ "--stagger-delay": "165ms" } as React.CSSProperties}
              >
                {current.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary"
                  >
                    <span className="w-4 h-4 rounded-full bg-brand-soft text-brand flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold">
                      ✓
                    </span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="stagger-item flex flex-wrap items-center gap-3"
              style={{ "--stagger-delay": "215ms" } as React.CSSProperties}
            >
              <Link
                href={`/projects#${current.slug}`}
                className="btn-primary flex-1 sm:flex-none"
              >
                <span>View case study</span>
                <span>→</span>
              </Link>
              <Link
                href={`/subsidiaries?company=${current.subsidiarySlug}`}
                className="btn-secondary"
              >
                <span>Subsidiary</span>
              </Link>
            </div>
          </div>

          {/* Right Fluted-Glass Photo Stage */}
          <div className="lg:col-span-7 fluted-backdrop p-5 sm:p-7 flex items-center justify-center min-h-[300px]">
            <div className="fluted-glass-overlay" />
            <div
              className="stagger-item relative z-10 w-full h-full min-h-[280px] sm:min-h-[360px] rounded-[16px] overflow-hidden border border-white/25 shadow-2xl"
              style={{ "--stagger-delay": "90ms" } as React.CSSProperties}
            >
              <Image
                src={current.image}
                alt={current.title}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover object-center"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                <span className="px-3 py-1 rounded-lg bg-black/65 backdrop-blur-md text-[11px] font-semibold text-white border border-white/15">
                  Client: {current.client}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-brand text-white text-[11px] font-bold">
                  {current.status} &middot; {current.year}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
