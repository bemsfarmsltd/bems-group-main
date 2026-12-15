"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  SERVICE_NAV_ITEMS,
  SERVICE_PRACTICE_GROUPS,
  type ServiceNavItem,
  type ServicePracticeGroup,
} from "@/data/services";
import TopoNetworkBackdrop from "@/components/TopoNetworkBackdrop";
import SpotlightCard from "@/components/SpotlightCard";

const ENGAGEMENT_STEPS = [
  {
    phase: "Phase 01",
    title: "Discovery & Consultation",
    desc: "We align on your objectives, operational realities, regulatory context, and success metrics.",
  },
  {
    phase: "Phase 02",
    title: "Cross-Sector Architecture",
    desc: "Our relevant subsidiary specialists design a tailored blueprint combining technology and execution.",
  },
  {
    phase: "Phase 03",
    title: "Coordinated Delivery",
    desc: "Dedicated project managers execute on schedule with transparent milestone tracking and QA.",
  },
  {
    phase: "Phase 04",
    title: "Scale & Ongoing Support",
    desc: "Long-term maintenance, training, and continuous optimization ensure lasting value.",
  },
];

export default function ServicesCatalog() {
  const [activeGroup, setActiveGroup] = useState<ServicePracticeGroup | "All">(
    "All"
  );
  const [selected, setSelected] = useState<ServiceNavItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const items =
    activeGroup === "All"
      ? SERVICE_NAV_ITEMS
      : SERVICE_NAV_ITEMS.filter((s) => s.group === activeGroup);

  return (
    <>
      {/* Sticky Group Filter */}
      <div className="sticky top-16 z-30 bg-page/95 backdrop-blur-md border-y border-hairline">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            <button
              type="button"
              onClick={() => setActiveGroup("All")}
              className={`whitespace-nowrap px-4 py-2 rounded-[10px] text-xs font-semibold transition-all cursor-pointer ${
                activeGroup === "All"
                  ? "bg-brand text-white"
                  : "bg-surface border border-hairline text-ink-secondary hover:text-ink"
              }`}
            >
              All 12 Services
            </button>
            {SERVICE_PRACTICE_GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`whitespace-nowrap px-4 py-2 rounded-[10px] text-xs font-semibold transition-all cursor-pointer ${
                  activeGroup === group
                    ? "bg-brand text-white"
                    : "bg-surface border border-hairline text-ink-secondary hover:text-ink"
                }`}
              >
                {group}
              </button>
            ))}
          </div>
          <span className="hidden sm:inline text-xs text-ink-muted flex-shrink-0">
            Showing {items.length} of {SERVICE_NAV_ITEMS.length}
          </span>
        </div>
      </div>

      {/* 12 Services Grid */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <TopoNetworkBackdrop variant="ecosystem" />
        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((svc) => (
              <SpotlightCard
                key={svc.id}
                id={svc.id}
                className="scroll-mt-36 group rounded-[20px] bg-surface border border-hairline hover:border-brand/40 p-4 transition-all duration-300 hover:-translate-y-1 target:border-brand target:ring-2 target:ring-brand/25"
              >
                <div>
                  {/* Fluted Visual Header */}
                  <Link
                    href={`/services/${svc.id}`}
                    className="block fluted-backdrop-slate rounded-[14px] h-44 p-3.5 mb-5"
                  >
                    <div className="fluted-glass-overlay" />
                    <div className="relative z-10 w-full h-full rounded-[10px] overflow-hidden border border-white/20 shadow-lg">
                      <Image
                        src={svc.previewImage}
                        alt={svc.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 380px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-bold text-white border border-white/15 tabular-nums">
                        {svc.code} / 12
                      </span>
                    </div>
                  </Link>

                  <div className="px-2">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand mb-1.5">
                      {svc.group}
                    </p>
                    <h2 className="editorial-serif text-[26px] text-ink leading-tight mb-2 group-hover:text-brand transition-colors">
                      <Link href={`/services/${svc.id}`} className="hover:underline">
                        {svc.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-ink-secondary leading-relaxed mb-4">
                      {svc.summary}
                    </p>

                    <ul className="space-y-1.5 mb-6">
                      {svc.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs text-ink-secondary"
                        >
                          <span className="text-brand font-bold">·</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-2 pt-4 border-t border-hairline flex items-center justify-between gap-3">
                  <Link
                    href={`/subsidiaries?company=${svc.subsidiarySlug}`}
                    className="text-xs text-ink-muted hover:text-ink transition-colors truncate"
                  >
                    {svc.subsidiaryName}
                  </Link>
                  <Link
                    href={`/services/${svc.id}`}
                    className="text-xs font-semibold text-brand hover:underline flex-shrink-0"
                  >
                    View details →
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage Conglomerate Delivery Process */}
      <section className="py-16 md:py-24 bg-surface border-y border-hairline">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              How We Deliver
            </p>
            <h2 className="editorial-h2 text-[34px] sm:text-[46px] text-ink">
              From initial consultation to lasting impact.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ENGAGEMENT_STEPS.map((step) => (
              <div
                key={step.phase}
                className="rounded-[18px] bg-elevated border border-hairline p-6"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand mb-3">
                  {step.phase}
                </p>
                <h3 className="editorial-serif text-2xl text-ink mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-2xl rounded-[22px] bg-page border border-hairline shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 fluted-backdrop p-5 flex items-end flex-shrink-0">
              <div className="fluted-glass-overlay" />
              <div className="relative z-10 w-full h-full rounded-[14px] overflow-hidden border border-white/25">
                <Image
                  src={selected.previewImage}
                  alt={selected.title}
                  fill
                  sizes="680px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                  className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/60 hover:bg-brand text-white text-sm flex items-center justify-center cursor-pointer transition-colors"
                >
                  ✕
                </button>
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF8A4C]">
                    {selected.group} &middot; {selected.code} / 12
                  </p>
                  <h3 className="editorial-serif text-3xl leading-tight mt-0.5">
                    {selected.title}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand mb-1.5">
                  {selected.tagline}
                </p>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {selected.summary}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted mb-3">
                  Key Service Deliverables
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selected.highlights.map((item) => (
                    <div
                      key={item}
                      className="p-3.5 rounded-[12px] bg-surface border border-hairline flex items-start gap-2.5 text-sm font-medium text-ink"
                    >
                      <span className="text-brand font-bold">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs text-ink-muted">
                  Lead subsidiary:{" "}
                  <Link
                    href={`/subsidiaries?company=${selected.subsidiarySlug}`}
                    onClick={() => setSelected(null)}
                    className="font-semibold text-ink hover:text-brand underline"
                  >
                    {selected.subsidiaryName}
                  </Link>
                </span>
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    `Service Inquiry: ${selected.title}`
                  )}`}
                  onClick={() => setSelected(null)}
                  className="btn-accent"
                >
                  <span>Request a quote</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
