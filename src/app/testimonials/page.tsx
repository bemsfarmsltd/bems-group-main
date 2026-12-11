import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TestimonialsFilterGrid from "@/components/TestimonialsFilterGrid";
import HomeCtaBanner from "@/components/HomeCtaBanner";

export const metadata: Metadata = {
  title: "Testimonials | BEMS GROUP",
  description:
    "Discover how BEMS GROUP’s commitment to innovation and quality helps clients and partners succeed across Africa.",
};

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-24">
        <section className="pt-8 pb-12 md:pt-12 md:pb-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center justify-center gap-2 text-xs text-ink-muted mb-5">
              <Link href="/" className="hover:text-brand transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-ink font-medium">Testimonials</span>
            </nav>

            <div className="max-w-3xl mx-auto text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Client &amp; Partner Voices
              </p>
              <h1 className="editorial-h1 text-[42px] sm:text-[60px] text-ink mb-5">
                Trusted by partners{" "}
                <span className="italic text-brand">across sectors.</span>
              </h1>
              <p className="text-[16px] sm:text-[18px] text-ink-secondary leading-relaxed">
                Read firsthand perspectives from enterprise partners, project leaders, and
                clients across technology, agribusiness, construction, oil &amp; gas, and
                logistics.
              </p>
            </div>
          </div>
        </section>

        <TestimonialsFilterGrid />
        <HomeCtaBanner />
      </main>
      <Footer />
    </>
  );
}
