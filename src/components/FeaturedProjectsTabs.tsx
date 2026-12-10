"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PROJECTS } from "@/data/projects";
import Reveal from "@/components/Reveal";

export default function FeaturedProjectsTabs() {
  const [activeSlug, setActiveSlug] = useState(PROJECTS[0].slug);
  const current =
    PROJECTS.find((p) => p.slug === activeSlug) ?? PROJECTS[0];

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Selected Portfolio
            </p>
            <h2 className="editorial-h2 text-[36px] sm:text-[52px] text-ink">
              Featured projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm font-medium text-ink hover:text-brand border-b border-hairline-strong hover:border-brand pb-0.5 inline-flex items-center gap-1.5 transition-colors self-start md:self-auto"
          >
            <span>View all projects</span>
            <span>→</span>
          </Link>
        </Reveal>

        {/* Framer-style Segmented Tab Bar */}
        <div className="p-1.5 rounded-[14px] bg-surface border border-hairline flex items-center gap-1.5 overflow-x-auto scrollbar-hide mb-6">
          {PROJECTS.map((project) => {
            const active = project.slug === current.slug;
            return (
              <button
                key={project.slug}
                type="button"
                onClick={() => setActiveSlug(project.slug)}
                className={`flex-1 min-w-[130px] px-4 py-2.5 rounded-[10px] text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap ${
                  active
                    ? "bg-elevated text-ink shadow-xs border border-hairline"
                    : "text-ink-muted hover:text-ink border border-transparent"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    active ? "bg-brand" : "bg-hairline-strong"
                  }`}
                />
                <span>{project.category}</span>
              </button>
            );
          })}
        </div>

        {/* Active Project Split Card */}
        <div
          key={current.slug}
          className="rounded-[22px] bg-surface border border-hairline overflow-hidden grid grid-cols-1 lg:grid-cols-12 animate-fadeIn"
        >
          {/* Left Copy */}
          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs mb-4">
                <span className="font-semibold text-brand">
                  {current.subsidiaryName}
                </span>
                <span className="text-ink-muted">&middot;</span>
                <span className="text-ink-muted">{current.location}</span>
              </div>

              <h3 className="editorial-h2 text-[30px] sm:text-[38px] text-ink mb-4">
                {current.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed mb-6">
                {current.summary}
              </p>

              <ul className="space-y-2.5 mb-8">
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

            <div className="flex flex-wrap items-center gap-3">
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
            <div className="relative z-10 w-full h-full min-h-[280px] sm:min-h-[360px] rounded-[16px] overflow-hidden border border-white/25 shadow-2xl">
              <Image
                src={current.image}
                alt={current.title}
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover"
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
