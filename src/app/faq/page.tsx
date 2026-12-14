import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqPageAccordion from "@/components/FaqPageAccordion";
import HomeCtaBanner from "@/components/HomeCtaBanner";

export const metadata: Metadata = {
  title: "FAQ | BEMS GROUP",
  description:
    "Answers to common questions about BEMS GROUP’s industries, services, subsidiaries, training programs, quotes, and privacy standards.",
};

export default function FaqPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-24">
        <section className="pt-8 pb-8 md:pt-12 md:pb-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <nav className="flex items-center justify-center gap-2 text-xs text-ink-muted mb-5">
              <Link href="/" className="hover:text-brand transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-ink font-medium">FAQ</span>
            </nav>

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Help &amp; Information
            </p>
            <h1 className="editorial-h1 text-[42px] sm:text-[58px] text-ink mb-4">
              Frequently asked{" "}
              <span className="italic text-brand">questions.</span>
            </h1>
            <p className="text-[16px] sm:text-[18px] text-ink-secondary leading-relaxed">
              Everything you need to know about partnering with BEMS GROUP and our eleven
              operating subsidiaries.
            </p>
          </div>
        </section>

        <FaqPageAccordion />
        <HomeCtaBanner />
      </main>
      <Footer />
    </>
  );
}
