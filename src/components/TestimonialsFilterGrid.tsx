"use client";

import { useState } from "react";
import {
  TESTIMONIALS,
  TESTIMONIAL_SECTORS,
  type TestimonialSector,
} from "@/data/testimonials";

export default function TestimonialsFilterGrid() {
  const [sector, setSector] = useState<TestimonialSector | "All">("All");

  const items =
    sector === "All"
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.sector === sector);

  return (
    <>
      <div className="sticky top-16 z-30 bg-page/95 backdrop-blur-md border-y border-hairline">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-2 overflow-x-auto scrollbar-hide">
          <button
            type="button"
            onClick={() => setSector("All")}
            className={`whitespace-nowrap px-4 py-2 rounded-[10px] text-xs font-semibold cursor-pointer transition-all ${
              sector === "All"
                ? "bg-brand text-white"
                : "bg-surface border border-hairline text-ink-secondary hover:text-ink"
            }`}
          >
            All Stories ({TESTIMONIALS.length})
          </button>
          {TESTIMONIAL_SECTORS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSector(s)}
              className={`whitespace-nowrap px-4 py-2 rounded-[10px] text-xs font-semibold cursor-pointer transition-all ${
                sector === s
                  ? "bg-brand text-white"
                  : "bg-surface border border-hairline text-ink-secondary hover:text-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <section className="py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-[20px] bg-elevated border border-hairline p-7 flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="px-2.5 py-1 rounded-full bg-brand-soft text-brand text-[10px] font-semibold uppercase tracking-wider">
                    {item.sector}
                  </span>
                  <span className="editorial-serif text-3xl text-brand/35 leading-none">
                    &ldquo;
                  </span>
                </div>
                <p className="editorial-serif text-[19px] text-ink leading-[1.5] mb-7">
                  {item.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-hairline flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-[#17171A] text-white border-t-2 border-t-[#FB5802] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-ink truncate">
                    {item.author}
                  </h3>
                  <p className="text-xs text-ink-muted truncate">
                    {item.organization
                      ? `${item.role}, ${item.organization}`
                      : item.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
