"use client";

import { useState } from "react";
import Link from "next/link";
import { FAQS } from "@/data/faqs";
import Reveal from "@/components/Reveal";

export default function HomeFaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section className="py-20 md:py-24 bg-surface/50 border-t border-hairline">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Common Inquiries
            </p>
            <h2 className="editorial-h2 text-[36px] sm:text-[50px] text-ink">
              Frequently asked questions
            </h2>
          </div>
          <Link
            href="/faq"
            className="text-sm font-medium text-ink hover:text-brand border-b border-hairline-strong hover:border-brand pb-0.5 inline-flex items-center gap-1.5 transition-colors self-start md:self-auto"
          >
            <span>All questions</span>
            <span>→</span>
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          {FAQS.slice(0, 6).map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-[14px] border transition-all duration-200 ${
                  isOpen
                    ? "bg-elevated border-brand/50 shadow-xs"
                    : "bg-surface border-hairline hover:border-hairline-strong"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-[15.5px] font-medium text-ink leading-snug">
                    {item.question}
                  </span>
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
                  <div className="px-5 pb-5 animate-fadeIn">
                    <p className="text-sm text-ink-secondary leading-relaxed mb-3">
                      {item.answer}
                    </p>
                    {item.ctaLabel && item.ctaHref && (
                      <Link
                        href={item.ctaHref}
                        className="text-xs font-semibold text-brand hover:underline"
                      >
                        {item.ctaLabel} →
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
