"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/data/projects";
import {
  VERIFIED_PROJECT_LEDGER,
  type VerifiedProjectEntry,
} from "@/data/corporate";

const LEDGER_SECTORS: Array<VerifiedProjectEntry["sector"] | "All"> = [
  "All",
  "GovTech & Software",
  "Networking & Security",
  "Infrastructure & Solar",
];

export default function ProjectsEditorial() {
  const [category, setCategory] = useState<ProjectCategory | "All">("All");
  const [ledgerFilter, setLedgerFilter] =
    useState<VerifiedProjectEntry["sector"] | "All">("All");

  const filtered =
    category === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === category);

  const filteredLedger =
    ledgerFilter === "All"
      ? VERIFIED_PROJECT_LEDGER
      : VERIFIED_PROJECT_LEDGER.filter((entry) => entry.sector === ledgerFilter);

  return (
    <>
      {/* Sticky Filter Bar */}
      <div className="sticky top-16 z-30 bg-page/95 backdrop-blur-md border-y border-hairline">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            <button
              type="button"
              onClick={() => setCategory("All")}
              className={`whitespace-nowrap px-4 py-2 rounded-[10px] text-xs font-semibold transition-all cursor-pointer ${
                category === "All"
                  ? "bg-brand text-white"
                  : "bg-surface border border-hairline text-ink-secondary hover:text-ink"
              }`}
            >
              All Sectors ({PROJECTS.length})
            </button>
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-[10px] text-xs font-semibold transition-all cursor-pointer ${
                  category === cat
                    ? "bg-brand text-white"
                    : "bg-surface border border-hairline text-ink-secondary hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="hidden sm:inline text-xs text-ink-muted">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          </span>
        </div>
      </div>

      {/* Case Studies Editorial Stack */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {filtered.map((study, idx) => (
            <article
              key={study.slug}
              id={study.slug}
              className="scroll-mt-36 rounded-[24px] bg-surface border border-hairline overflow-hidden grid grid-cols-1 lg:grid-cols-12 target:border-brand target:ring-2 target:ring-brand/25"
            >
              {/* Fluted Photo Column */}
              <div
                className={`lg:col-span-5 fluted-backdrop p-4 sm:p-7 flex items-center justify-center min-h-[240px] sm:min-h-[320px] ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="fluted-glass-overlay" />
                <div className="relative z-10 w-full aspect-[4/3] lg:aspect-square max-h-[440px] rounded-[16px] overflow-hidden border border-white/25 shadow-2xl bg-[#141416]">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover object-center"
                  />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-white border border-white/15">
                      {study.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-brand text-white text-[10px] font-bold">
                      {study.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Editorial Case Study Body */}
              <div className="lg:col-span-7 p-5 sm:p-10 flex flex-col justify-between bg-elevated">
                <div>
                  {/* Meta Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 mb-6 border-b border-hairline text-xs">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-ink-muted mb-0.5">
                        Client
                      </p>
                      <p className="font-semibold text-ink">{study.client}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-ink-muted mb-0.5">
                        Subsidiary
                      </p>
                      <Link
                        href={`/subsidiaries?company=${study.subsidiarySlug}`}
                        className="font-semibold text-brand hover:underline"
                      >
                        {study.subsidiaryName}
                      </Link>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-ink-muted mb-0.5">
                        Location
                      </p>
                      <p className="font-semibold text-ink">{study.location}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-ink-muted mb-0.5">
                        Year
                      </p>
                      <p className="font-semibold text-ink">{study.year}</p>
                    </div>
                  </div>

                  <h2 className="editorial-h2 text-[26px] sm:text-[38px] text-ink mb-3">
                    {study.title}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed mb-6">
                    {study.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="p-4 rounded-[14px] bg-surface border border-hairline">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-muted mb-1.5">
                        The Challenge
                      </p>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>
                    <div className="p-4 rounded-[14px] bg-brand-soft/60 border border-brand/25">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand mb-1.5">
                        Our Solution
                      </p>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-1.5 mb-7">
                    {study.outcomes.map((o) => (
                      <li
                        key={o}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary"
                      >
                        <span className="text-brand font-bold">✓</span>
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(
                      `Project Inquiry: Similar to ${study.title}`
                    )}`}
                    className="btn-primary"
                  >
                    <span>Discuss a similar project</span>
                    <span>→</span>
                  </Link>
                  <Link
                    href={`/subsidiaries?company=${study.subsidiarySlug}`}
                    className="text-xs font-semibold text-brand hover:underline"
                  >
                    View {study.subsidiaryName} →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Verified Multi-Sector Track Record (2016–2024) */}
      <section className="py-16 md:py-24 bg-surface border-t border-hairline">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Verified Institutional Track Record
            </p>
            <h2 className="editorial-h2 text-[34px] sm:text-[46px] text-ink mb-4">
              Selected deployments &amp; public-sector engagements (2016–2024)
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Proven execution across federal institutions, state governments, universities,
              financial institutions, and international development initiatives.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {LEDGER_SECTORS.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setLedgerFilter(sec)}
                className={`px-4 py-2 rounded-[10px] text-xs font-semibold transition-all cursor-pointer ${
                  ledgerFilter === sec
                    ? "bg-brand text-white"
                    : "bg-elevated border border-hairline text-ink-secondary hover:text-ink"
                }`}
              >
                {sec}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredLedger.map((entry) => (
              <div
                key={`${entry.year}-${entry.title}`}
                className="rounded-[18px] bg-elevated border border-hairline p-6 flex flex-col justify-between hover:border-brand/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-brand-soft text-brand text-[10px] font-bold uppercase tracking-wider">
                      {entry.sector}
                    </span>
                    <span className="text-xs font-bold text-ink tabular-nums">
                      {entry.year}
                    </span>
                  </div>
                  <h3 className="editorial-serif text-xl text-ink mb-2 leading-snug">
                    {entry.title}
                  </h3>
                  <p className="text-xs font-semibold text-ink-secondary mb-4">
                    Client: <span className="text-ink">{entry.client}</span>
                  </p>
                </div>
                <div className="pt-3 border-t border-hairline flex items-center justify-between gap-2 text-[11px] text-ink-muted">
                  <span className="font-medium text-brand">{entry.subsidiary}</span>
                  <span>{entry.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
