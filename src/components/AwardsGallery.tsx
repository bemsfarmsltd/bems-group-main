"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  HONORS_AND_AWARDS,
  type HonorCategory,
  type HonorRecognition,
} from "@/data/corporate";

interface AwardsGalleryProps {
  variant?: "full" | "preview";
}

const CATEGORY_OPTIONS: Array<"All" | HonorCategory> = [
  "All",
  "Industry Award",
  "Leadership & Peace",
  "Institutional Fellowship",
  "Academic & Patronage",
];

export default function AwardsGallery({
  variant = "full",
}: AwardsGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | HonorCategory>(
    "All"
  );
  const [selectedAward, setSelectedAward] = useState<HonorRecognition | null>(
    null
  );

  const visibleItems =
    variant === "preview"
      ? HONORS_AND_AWARDS.filter((a) => a.featured).slice(0, 4)
      : activeCategory === "All"
      ? HONORS_AND_AWARDS
      : HONORS_AND_AWARDS.filter((a) => a.category === activeCategory);

  const activeIndex = selectedAward
    ? visibleItems.findIndex((a) => a.id === selectedAward.id)
    : -1;

  const stepLightbox = useCallback(
    (dir: -1 | 1) => {
      if (visibleItems.length === 0 || activeIndex === -1) return;
      const next =
        (activeIndex + dir + visibleItems.length) % visibleItems.length;
      setSelectedAward(visibleItems[next]);
    },
    [activeIndex, visibleItems]
  );

  useEffect(() => {
    if (!selectedAward) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedAward(null);
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedAward, stepLightbox]);

  return (
    <div>
      {/* Section Header (Center Aligned) */}
      <div className="max-w-3xl mx-auto text-center mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
          {variant === "preview"
            ? "Verified Credentials & Distinctions"
            : "Awards, Honors & Fellowships Gallery"}
        </p>
        <h2 className="editorial-h2 text-[34px] sm:text-[44px] text-ink mb-4">
          {variant === "preview" ? (
            <>
              Recognized across{" "}
              <span className="italic text-brand">industry &amp; leadership</span>
            </>
          ) : (
            <>
              Twelve verified awards,{" "}
              <span className="italic text-brand">fellowships &amp; plaques</span>
            </>
          )}
        </h2>
        <p className="text-sm sm:text-base text-ink-secondary max-w-2xl mx-auto leading-relaxed">
          {variant === "preview"
            ? "Highlights from BEMS GROUP’s archive of institutional awards, agricultural honors, and executive leadership citations—click any plaque to inspect it up close."
            : "Every certificate and crystal plaque from BEMS GROUP’s corporate archive, digitally restored for inspection. Select any item to view the full citation and seal."}
        </p>
      </div>

      {/* Category Filter Tabs (Full Gallery Mode Only) */}
      {variant === "full" && (
        <div
          role="tablist"
          aria-label="Filter awards by category"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {CATEGORY_OPTIONS.map((category) => {
            const count =
              category === "All"
                ? HONORS_AND_AWARDS.length
                : HONORS_AND_AWARDS.filter((a) => a.category === category).length;
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? "bg-brand text-white border-brand shadow-sm"
                    : "bg-elevated text-ink-secondary border-hairline hover:border-brand/50 hover:text-ink"
                }`}
              >
                {category === "All" ? "All Honors" : category} ({count})
              </button>
            );
          })}
        </div>
      )}

      {/* Matboard Certificate Gallery Grid */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 ${
          variant === "preview" ? "lg:grid-cols-4" : "lg:grid-cols-3"
        } gap-5`}
      >
        {visibleItems.map((award) => (
          <button
            key={award.id}
            type="button"
            onClick={() => setSelectedAward(award)}
            className="group text-left rounded-[20px] bg-elevated border border-hairline hover:border-brand/50 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between cursor-pointer"
          >
            {/* Archival Museum Matboard Container */}
            <div className="relative aspect-[4/3] w-full bg-[#EFECE5] dark:bg-[#19191D] border-b border-hairline overflow-hidden p-4 flex items-center justify-center">
              <div className="relative w-full h-full">
                <Image
                  src={award.image}
                  alt={`${award.title} — ${award.issuer}`}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  className="object-contain transition-transform duration-500 group-hover:scale-[1.03] drop-shadow-md"
                />
              </div>

              {/* Top Year & Inspect Affordance */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
                {award.year}
              </div>
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 dark:bg-black/80 text-ink dark:text-white text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200 border border-hairline shadow-xs">
                Inspect ↗
              </div>
            </div>

            {/* Card Copy Footer */}
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand mb-1.5">
                  {award.category}
                </p>
                <h3 className="text-sm sm:text-[15px] font-bold text-ink leading-snug group-hover:text-brand transition-colors mb-1.5">
                  {award.title}
                </h3>
                <p className="text-xs text-ink-secondary leading-relaxed line-clamp-2">
                  {award.issuer}
                </p>
              </div>
              <div className="pt-2.5 border-t border-hairline flex items-center justify-between gap-2 text-[11px] text-ink-muted">
                <span className="truncate font-medium">{award.recipient}</span>
                <span className="text-brand font-semibold shrink-0">View</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Preview Mode CTA to Full Gallery */}
      {variant === "preview" && (
        <div className="mt-10 flex justify-center">
          <Link href="/about#awards" className="btn-secondary">
            <span>Explore all {HONORS_AND_AWARDS.length} awards &amp; certificates</span>
            <span>→</span>
          </Link>
        </div>
      )}

      {/* Full-Screen Inspection Lightbox Modal */}
      {selectedAward && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedAward.title}
          onClick={() => setSelectedAward(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-[24px] bg-elevated border border-hairline shadow-2xl overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedAward(null)}
              aria-label="Close certificate preview"
              className="sticky lg:absolute top-3 right-3 sm:top-4 sm:right-4 ml-auto mt-3 mr-3 lg:m-0 z-20 w-9 h-9 rounded-full bg-surface/95 border border-hairline text-ink hover:text-brand flex items-center justify-center text-sm font-bold shadow-md cursor-pointer"
            >
              ✕
            </button>

            {/* Left Visual Plaque Stage */}
            <div className="lg:col-span-7 bg-[#EAE6DC] dark:bg-[#141418] p-4 sm:p-8 lg:p-10 -mt-9 lg:mt-0 flex items-center justify-center min-h-[240px] sm:min-h-[340px] lg:min-h-[460px] relative border-b lg:border-b-0 lg:border-r border-hairline">
              <div className="relative w-full h-[220px] sm:h-[340px] lg:h-[460px]">
                <Image
                  src={selectedAward.image}
                  alt={selectedAward.title}
                  fill
                  unoptimized
                  className="object-contain drop-shadow-xl"
                />
              </div>
            </div>

            {/* Right Metadata & Navigation Panel */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 pr-8">
                  <span className="px-2.5 py-1 rounded-full bg-brand-soft text-brand text-[10px] font-bold uppercase tracking-wider">
                    {selectedAward.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-surface border border-hairline text-ink-muted text-[11px] font-semibold">
                    {selectedAward.year}
                  </span>
                </div>

                <h3 className="editorial-h2 text-2xl sm:text-[28px] text-ink leading-tight">
                  {selectedAward.title}
                </h3>

                <div className="space-y-3 pt-2 border-t border-hairline text-sm">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-ink-muted mb-0.5">
                      Awarding Body / Institution
                    </p>
                    <p className="text-ink font-medium">{selectedAward.issuer}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-ink-muted mb-0.5">
                      Conferred Upon
                    </p>
                    <p className="text-ink font-medium">{selectedAward.recipient}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-ink-muted mb-0.5">
                      Citation Summary
                    </p>
                    <p className="text-ink-secondary leading-relaxed">
                      {selectedAward.citation}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-hairline space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    className="btn-secondary !py-2 !px-3.5 text-xs"
                  >
                    ← Prev
                  </button>
                  <span className="text-xs font-medium text-ink-muted">
                    {activeIndex + 1} of {visibleItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    className="btn-secondary !py-2 !px-3.5 text-xs"
                  >
                    Next →
                  </button>
                </div>

                {variant === "preview" && (
                  <Link
                    href="/about#awards"
                    onClick={() => setSelectedAward(null)}
                    className="btn-primary w-full justify-center text-xs"
                  >
                    View full 12-award gallery →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
