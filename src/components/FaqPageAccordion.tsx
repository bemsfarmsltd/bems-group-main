"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { FAQS, FAQ_CATEGORIES, type FaqCategory } from "@/data/faqs";

export default function FaqPageAccordion() {
  const [category, setCategory] = useState<FaqCategory | "All">("All");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((f) => {
      if (category !== "All" && f.category !== category) return false;
      if (!q) return true;
      return (
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-10">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions (e.g. subsidiaries, training, partnerships, quotes)..."
            aria-label="Search FAQs"
            className="w-full px-4 py-3.5 rounded-[12px] bg-elevated border border-hairline focus:border-brand text-sm text-ink placeholder:text-ink-muted outline-none transition-colors"
          />

          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
            <button
              type="button"
              onClick={() => setCategory("All")}
              className={`whitespace-nowrap px-4 py-2 rounded-[10px] text-xs font-semibold cursor-pointer ${
                category === "All"
                  ? "bg-brand text-white"
                  : "bg-surface border border-hairline text-ink-secondary hover:text-ink"
              }`}
            >
              All ({FAQS.length})
            </button>
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-[10px] text-xs font-semibold cursor-pointer ${
                  category === cat
                    ? "bg-brand text-white"
                    : "bg-surface border border-hairline text-ink-secondary hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {items.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-[16px] border transition-all ${
                  isOpen
                    ? "bg-elevated border-brand/55 shadow-xs"
                    : "bg-surface border-hairline hover:border-hairline-strong"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="text-xs font-bold text-brand tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base font-medium text-ink leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-base transition-all ${
                      isOpen
                        ? "bg-brand text-white rotate-45"
                        : "bg-elevated border border-hairline text-ink-muted"
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pl-14 animate-fadeIn">
                    <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed mb-4">
                      {faq.answer}
                    </p>
                    {faq.ctaLabel && faq.ctaHref && (
                      <Link
                        href={faq.ctaHref}
                        className="text-xs font-semibold text-brand hover:underline"
                      >
                        {faq.ctaLabel} →
                      </Link>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
