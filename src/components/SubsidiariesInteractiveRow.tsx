"use client";

import { useEffect, useState, useRef, type CSSProperties } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { SUBSIDIARIES, type Subsidiary } from "@/data/subsidiaries";
import SpotlightCard from "@/components/SpotlightCard";

export default function SubsidiariesInteractiveRow() {
  const searchParams = useSearchParams();
  const contentTopRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  const initialParam = searchParams.get("company");
  const initialMatch =
    SUBSIDIARIES.find((s) => s.slug === initialParam)?.slug ??
    SUBSIDIARIES[0].slug;

  const [selectedSlug, setSelectedSlug] = useState(initialMatch);

  const selected: Subsidiary =
    SUBSIDIARIES.find((s) => s.slug === selectedSlug) ?? SUBSIDIARIES[0];
  const selectedIndex = SUBSIDIARIES.findIndex((s) => s.slug === selected.slug);
  const prevSub =
    SUBSIDIARIES[(selectedIndex - 1 + SUBSIDIARIES.length) % SUBSIDIARIES.length];
  const nextSub = SUBSIDIARIES[(selectedIndex + 1) % SUBSIDIARIES.length];

  useEffect(() => {
    const syncIndicator = () => {
      const btn = tabRefs.current[selectedIndex];
      const bar = indicatorRef.current;
      if (!btn || !bar) return;
      const inset = 12;
      bar.style.width = `${Math.max(btn.offsetWidth - inset * 2, 24)}px`;
      bar.style.transform = `translate3d(${btn.offsetLeft + inset}px, 0, 0)`;
      bar.style.opacity = "1";
    };

    syncIndicator();
    window.addEventListener("resize", syncIndicator);
    return () => window.removeEventListener("resize", syncIndicator);
  }, [selectedIndex]);

  const handleSelect = (slug: string, shouldScroll = false) => {
    setSelectedSlug(slug);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("company", slug);
      window.history.replaceState(null, "", url.toString());
    }
    if (shouldScroll && contentTopRef.current) {
      contentTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const contactHref = `/contact?subsidiary=${encodeURIComponent(
    selected.slug
  )}&subject=${encodeURIComponent(`Inquiry regarding ${selected.name}`)}`;

  return (
    <>
      {/* ── STICKY HORIZONTAL 10-SUBSIDIARY SELECTOR ROW ────────────── */}
      <div className="sticky top-16 z-30 bg-page/95 backdrop-blur-md border-y border-hairline shadow-xs">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex items-center justify-between gap-4 mb-2.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
              Select Operating Company ({selectedIndex + 1} / {SUBSIDIARIES.length})
            </p>
            <p className="text-[11px] font-medium text-brand hidden sm:block">
              Hover &amp; click any subsidiary to load its profile below
            </p>
          </div>

          <div
            role="tablist"
            aria-label="BEMS GROUP Subsidiaries"
            className="relative flex xl:grid xl:grid-cols-10 gap-2 overflow-x-auto scrollbar-hide pb-2"
          >
            {SUBSIDIARIES.map((sub, idx) => {
              const active = sub.slug === selected.slug;
              return (
                <button
                  key={sub.slug}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`sub-panel-${sub.slug}`}
                  onClick={() => handleSelect(sub.slug, true)}
                  className={`group relative flex-shrink-0 w-[122px] xl:w-auto rounded-[12px] border px-2 py-2.5 flex flex-col items-center justify-between text-center transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-elevated border-brand shadow-sm -translate-y-0.5"
                      : "bg-surface/80 border-hairline hover:border-brand/60 hover:bg-elevated hover:-translate-y-0.5"
                  }`}
                >
                  <div className="w-full h-10 rounded-lg bg-white border border-black/6 flex items-center justify-center p-1 mb-1.5 overflow-hidden">
                    {sub.logo ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={sub.logo}
                          alt={`${sub.name} logo`}
                          fill
                          unoptimized
                          className="object-contain transition-transform duration-200 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-md bg-[#17171A] text-white border-t-2 border-t-[#FB5802] flex items-center justify-center text-[10px] font-bold tracking-wider">
                        {sub.badgeText}
                      </div>
                    )}
                  </div>

                  <span
                    className={`text-[11px] font-semibold leading-tight line-clamp-1 transition-colors ${
                      active
                        ? "text-brand"
                        : "text-ink-secondary group-hover:text-ink"
                    }`}
                  >
                    {sub.shortName}
                  </span>
                </button>
              );
            })}

            {/* Smooth Sliding Active Underline Indicator */}
            <span
              ref={indicatorRef}
              aria-hidden="true"
              style={{
                opacity: 0,
                transition:
                  "transform 340ms cubic-bezier(0.22, 1, 0.36, 1), width 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease",
                willChange: "transform, width",
              }}
              className="pointer-events-none absolute left-0 bottom-0 h-[3px] rounded-full bg-brand shadow-[0_0_12px_rgba(251,88,2,0.55)]"
            />
          </div>
        </div>
      </div>

      {/* ── DYNAMICALLY POPULATED SUBSIDIARY PROFILE ────────────────── */}
      <div
        ref={contentTopRef}
        id={`sub-panel-${selected.slug}`}
        role="tabpanel"
        key={selected.slug}
        className="scroll-mt-[190px] animate-fadeIn"
      >
        {/* ABOUT SECTION + MAIN WEBSITE CTA */}
        <section className="relative overflow-hidden py-16 md:py-24">
          {/* Dynamic Sector-Matched Ambient Atmospheric Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          >
            <Image
              key={`bg-${selected.slug}`}
              src={selected.heroImage}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center opacity-[0.11] dark:opacity-[0.17] blur-2xl scale-110 transition-opacity duration-700"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, color-mix(in srgb, var(--bg-page) 68%, transparent) 0%, color-mix(in srgb, var(--bg-page) 86%, transparent) 60%, var(--bg-page) 100%)",
              }}
            />
            <div
              className="absolute -top-24 right-[-8%] w-[520px] h-[420px] rounded-full blur-3xl opacity-[0.12] dark:opacity-[0.18]"
              style={{
                background:
                  "radial-gradient(circle, rgba(251,88,2,0.75) 0%, rgba(251,88,2,0) 70%)",
              }}
            />
            <div className="absolute inset-0 bg-arch-grid opacity-[0.26] dark:opacity-[0.20]" />
          </div>

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Editorial About */}
              <div className="lg:col-span-7">
                <div
                  className="stagger-item flex flex-wrap items-center gap-3 mb-4"
                  style={{ "--stagger-delay": "0ms" } as CSSProperties}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                    About
                  </span>
                  <span
                    className="w-1 h-1 rounded-full bg-hairline-strong"
                    aria-hidden="true"
                  />
                  <span className="px-3 py-1 rounded-full bg-surface border border-hairline text-[11px] font-medium text-ink-secondary">
                    {selected.sector}
                  </span>
                </div>

                <div
                  className="stagger-item pb-7 mb-7 border-b border-hairline"
                  style={{ "--stagger-delay": "60ms" } as CSSProperties}
                >
                  <h2 className="editorial-h2 text-[40px] sm:text-[50px] text-ink leading-[1.06]">
                    {selected.name}
                  </h2>
                  <p className="text-[15px] sm:text-[17px] font-medium text-brand mt-2.5 leading-snug">
                    {selected.tagline}
                  </p>
                </div>

                <div
                  className="stagger-item space-y-4 text-[15px] sm:text-base text-ink-secondary leading-[1.75] mb-9"
                  style={{ "--stagger-delay": "120ms" } as CSSProperties}
                >
                  {selected.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {/* Main Website CTA Right Inside the About Section */}
                <div
                  className="stagger-item rounded-[18px] bg-surface border border-hairline p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                  style={{ "--stagger-delay": "180ms" } as CSSProperties}
                >
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand mb-1">
                      {selected.websiteUrl ? "Official Website" : "Direct Inquiry"}
                    </p>
                    <p className="text-sm font-semibold text-ink">
                      {selected.websiteUrl
                        ? `Visit ${selected.name} on its main website`
                        : `Connect directly with ${selected.name}`}
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {selected.websiteUrl
                        ? `Opens ${selected.websiteLabel} in a new tab`
                        : "Dedicated website coming soon — reach us through BEMS GROUP"}
                    </p>
                  </div>

                  <div className="flex-shrink-0">
                    {selected.websiteUrl ? (
                      <a
                        href={selected.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-accent"
                      >
                        <span>Visit {selected.websiteLabel}</span>
                        <span>↗</span>
                      </a>
                    ) : (
                      <Link href={contactHref} className="btn-accent">
                        <span>Contact {selected.shortName}</span>
                        <span>→</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Fluted-Glass Visual Stage */}
              <div
                className="stagger-item lg:col-span-5 space-y-5"
                style={{ "--stagger-delay": "95ms" } as CSSProperties}
              >
                <div className="fluted-backdrop rounded-[22px] p-5 border border-hairline shadow-lg">
                  <div className="fluted-glass-overlay" />
                  <div className="relative z-10 aspect-[4/3] w-full rounded-[15px] overflow-hidden border border-white/25 shadow-xl bg-[#141416]">
                    <Image
                      src={selected.heroImage}
                      alt={selected.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 text-white">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF8A4C]">
                        BEMS GROUP Subsidiary
                      </p>
                      <p className="editorial-serif text-xl mt-0.5">
                        {selected.navSubtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[18px] bg-surface border border-hairline p-6 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted mb-1">
                      Services Rendered
                    </p>
                    <p className="editorial-serif text-3xl text-ink">
                      {selected.servicesRendered.length}
                      <span className="font-sans text-xs font-medium text-brand ml-1.5">
                        Core Areas
                      </span>
                    </p>
                  </div>
                  <div className="border-l border-hairline pl-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted mb-1">
                      Products
                    </p>
                    <p className="editorial-serif text-3xl text-ink">
                      {selected.products.length}
                      <span className="font-sans text-xs font-medium text-brand ml-1.5">
                        Offerings
                      </span>
                    </p>
                  </div>
                  <div className="col-span-2 pt-4 border-t border-hairline flex items-center justify-between text-xs">
                    <span className="text-ink-muted">Aligned Group Service</span>
                    <Link
                      href={`/services#${selected.relatedServiceId}`}
                      className="font-semibold text-brand hover:underline"
                    >
                      {selected.relatedServiceLabel} →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES RENDERED */}
        <section className="py-16 md:py-24 bg-surface border-y border-hairline">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-2.5">
                  Services Rendered
                </p>
                <h2 className="editorial-h2 text-[34px] sm:text-[46px] text-ink">
                  What {selected.name} delivers
                </h2>
              </div>
              <Link
                href={contactHref}
                className="text-sm font-medium text-ink hover:text-brand border-b border-hairline-strong hover:border-brand pb-0.5 self-start md:self-auto transition-colors"
              >
                Request a tailored quote →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {selected.servicesRendered.map((svc, idx) => (
                <SpotlightCard
                  key={svc.title}
                  as="div"
                  className="rounded-[18px] bg-elevated border border-hairline hover:border-brand/35 p-6 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold text-brand tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="w-6 h-px bg-hairline-strong" />
                    </div>
                    <h3 className="text-[17px] font-semibold text-ink mb-2 leading-snug">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {svc.description}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCTS & SOLUTIONS */}
        <section className="py-16 md:py-24">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-2.5">
                  Products &amp; Offerings
                </p>
                <h2 className="editorial-h2 text-[34px] sm:text-[46px] text-ink">
                  Products by {selected.name}
                </h2>
              </div>
              {selected.websiteUrl && (
                <a
                  href={selected.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-brand hover:underline self-start md:self-auto"
                >
                  Visit {selected.websiteLabel} ↗
                </a>
              )}
            </div>

            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                selected.products.length === 3 || selected.products.length >= 6
                  ? "lg:grid-cols-3"
                  : "lg:grid-cols-4"
              } gap-5`}
            >
              {selected.products.map((product, idx) => (
                <SpotlightCard
                  key={product.name}
                  as="div"
                  className="group rounded-[18px] bg-surface border border-hairline hover:border-brand/40 p-6 transition-all duration-200 hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span className="px-2.5 py-1 rounded-full bg-brand-soft text-brand text-[10px] font-semibold uppercase tracking-wider">
                        {product.category}
                      </span>
                      {product.logo ? (
                        <div className="relative w-14 h-14 rounded-xl bg-white border border-black/8 p-1.5 flex-shrink-0">
                          <Image
                            src={product.logo}
                            alt={`${product.name} logo`}
                            fill
                            unoptimized
                            className="object-contain p-0.5"
                          />
                        </div>
                      ) : (
                        <span className="text-xs font-bold text-ink-muted tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      )}
                    </div>

                    <h3 className="editorial-serif text-[23px] text-ink group-hover:text-brand transition-colors leading-snug mb-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-hairline">
                    {product.websiteUrl ? (
                      <a
                        href={product.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-brand hover:underline inline-flex items-center gap-1"
                      >
                        <span>Launch {product.websiteLabel ?? product.name}</span>
                        <span>↗</span>
                      </a>
                    ) : (
                      <Link
                        href={`/contact?subsidiary=${encodeURIComponent(
                          selected.slug
                        )}&subject=${encodeURIComponent(
                          `Product Inquiry: ${product.name} (${selected.shortName})`
                        )}`}
                        className="text-xs font-semibold text-ink hover:text-brand transition-colors inline-flex items-center gap-1"
                      >
                        <span>Inquire about product</span>
                        <span>→</span>
                      </Link>
                    )}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* PREV / NEXT SUBSIDIARY STEPPER */}
        <section className="py-10 bg-surface/60 border-t border-hairline">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => handleSelect(prevSub.slug, true)}
              className="group p-5 rounded-[16px] bg-elevated border border-hairline hover:border-brand/50 flex items-center gap-4 text-left transition-all cursor-pointer"
            >
              <span className="w-10 h-10 rounded-full bg-surface border border-hairline group-hover:border-brand group-hover:text-brand flex items-center justify-center flex-shrink-0">
                ←
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Previous Subsidiary
                </p>
                <p className="editorial-serif text-xl text-ink group-hover:text-brand truncate">
                  {prevSub.name}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleSelect(nextSub.slug, true)}
              className="group p-5 rounded-[16px] bg-elevated border border-hairline hover:border-brand/50 flex items-center justify-end text-right gap-4 transition-all cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Next Subsidiary
                </p>
                <p className="editorial-serif text-xl text-ink group-hover:text-brand truncate">
                  {nextSub.name}
                </p>
              </div>
              <span className="w-10 h-10 rounded-full bg-surface border border-hairline group-hover:border-brand group-hover:text-brand flex items-center justify-center flex-shrink-0">
                →
              </span>
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
