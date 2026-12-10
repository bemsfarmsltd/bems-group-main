"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { SUBSIDIARIES } from "@/data/subsidiaries";

export default function ContactFormFramer() {
  const searchParams = useSearchParams();
  const subParam = searchParams.get("subsidiary");
  const initialSubsidiary =
    SUBSIDIARIES.find((s) => s.slug === subParam)?.name ??
    "General Corporate Inquiry";
  const initialSubject = searchParams.get("subject") ?? "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [subsidiary, setSubsidiary] = useState(initialSubsidiary);
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const mailtoHref = `mailto:info@bemsgroup.com?subject=${encodeURIComponent(
      `[${subsidiary}] ${subject}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}${
        organization ? `\nOrganization: ${organization}` : ""
      }\n\n${message}`
    )}`;

    return (
      <div className="rounded-[22px] bg-surface border border-hairline p-8 sm:p-10 text-center animate-fadeIn">
        <div className="w-14 h-14 rounded-2xl bg-brand-soft text-brand flex items-center justify-center mx-auto mb-5 text-xl font-bold">
          ✓
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-2">
          Inquiry Prepared
        </p>
        <h3 className="editorial-serif text-3xl text-ink mb-3">
          Thank you, {name}
        </h3>
        <p className="text-sm text-ink-secondary leading-relaxed max-w-md mx-auto mb-7">
          Your inquiry for <strong className="text-ink">{subsidiary}</strong> is ready.
          Our team will follow up at <strong className="text-ink">{email}</strong>.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href={mailtoHref} className="btn-accent">
            <span>Send Copy via Email Client</span>
            <span>↗</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setOrganization("");
              setSubject("");
              setMessage("");
            }}
            className="btn-secondary"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[22px] bg-surface border border-hairline p-7 sm:p-10 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="f-name"
            className="block text-xs font-semibold text-ink mb-1.5"
          >
            Full name <span className="text-brand">*</span>
          </label>
          <input
            id="f-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-[10px] bg-elevated border border-hairline focus:border-brand text-sm text-ink placeholder:text-ink-muted outline-none transition-colors"
          />
        </div>
        <div>
          <label
            htmlFor="f-email"
            className="block text-xs font-semibold text-ink mb-1.5"
          >
            Work email <span className="text-brand">*</span>
          </label>
          <input
            id="f-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full px-4 py-3 rounded-[10px] bg-elevated border border-hairline focus:border-brand text-sm text-ink placeholder:text-ink-muted outline-none transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="f-org"
            className="block text-xs font-semibold text-ink mb-1.5"
          >
            Organization / Company
          </label>
          <input
            id="f-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Optional"
            className="w-full px-4 py-3 rounded-[10px] bg-elevated border border-hairline focus:border-brand text-sm text-ink placeholder:text-ink-muted outline-none transition-colors"
          />
        </div>
        <div>
          <label
            htmlFor="f-sub"
            className="block text-xs font-semibold text-ink mb-1.5"
          >
            Subsidiary / Department
          </label>
          <select
            id="f-sub"
            value={subsidiary}
            onChange={(e) => setSubsidiary(e.target.value)}
            className="w-full px-4 py-3 rounded-[10px] bg-elevated border border-hairline focus:border-brand text-sm text-ink outline-none transition-colors"
          >
            <option value="General Corporate Inquiry">
              General Corporate Inquiry
            </option>
            {SUBSIDIARIES.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name} — {s.sector}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="f-subject"
          className="block text-xs font-semibold text-ink mb-1.5"
        >
          Subject <span className="text-brand">*</span>
        </label>
        <input
          id="f-subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="How can BEMS GROUP support your goals?"
          className="w-full px-4 py-3 rounded-[10px] bg-elevated border border-hairline focus:border-brand text-sm text-ink placeholder:text-ink-muted outline-none transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="f-msg"
          className="block text-xs font-semibold text-ink mb-1.5"
        >
          Message <span className="text-brand">*</span>
        </label>
        <textarea
          id="f-msg"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share details about your project scope, service needs, or partnership inquiry..."
          className="w-full px-4 py-3 rounded-[10px] bg-elevated border border-hairline focus:border-brand text-sm text-ink placeholder:text-ink-muted outline-none transition-colors resize-y"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-ink-muted">
          Protected under our{" "}
          <Link href="/privacy" className="text-brand hover:underline font-medium">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="text-brand hover:underline font-medium">
            Terms
          </Link>
          .
        </p>
        <button type="submit" className="btn-accent">
          <span>Submit Inquiry</span>
          <span>→</span>
        </button>
      </div>
    </form>
  );
}
