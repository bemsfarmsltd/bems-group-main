"use client";

import { useRef } from "react";
import Link from "next/link";
import { TESTIMONIALS } from "@/data/testimonials";
import Reveal from "@/components/Reveal";

export default function TestimonialsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const offset = Math.min(460, el.clientWidth * 0.85);
    el.scrollBy({
      left: dir === "next" ? offset : -offset,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center text-center gap-5 mb-12">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Client &amp; Partner Voices
            </p>
            <h2 className="editorial-h2 text-[36px] sm:text-[52px] text-ink">
              What our clients say
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full bg-elevated border border-hairline-strong hover:border-brand hover:text-brand text-ink flex items-center justify-center transition-colors cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-elevated border border-hairline-strong hover:border-brand hover:text-brand text-ink flex items-center justify-center transition-colors cursor-pointer"
            >
              →
            </button>
            <Link
              href="/testimonials"
              className="ml-2 text-xs font-semibold text-brand hover:underline whitespace-nowrap"
            >
              View all ({TESTIMONIALS.length}) →
            </Link>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
        >
          {TESTIMONIALS.slice(0, 6).map((item) => (
            <article
              key={item.id}
              className="snap-start flex-shrink-0 w-[88vw] sm:w-[420px] rounded-[20px] bg-elevated border border-hairline shadow-sm p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand bg-brand-soft px-2.5 py-1 rounded-full">
                    {item.sector}
                  </span>
                  <span className="editorial-serif text-3xl text-brand/40 leading-none">
                    &ldquo;
                  </span>
                </div>
                <p className="editorial-serif text-[19px] sm:text-[20px] text-ink leading-[1.48] mb-7">
                  {item.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-hairline flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-[#17171A] text-white border-t-2 border-t-[#FB5802] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink truncate">
                    {item.author}
                  </p>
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
      </div>
    </section>
  );
}
