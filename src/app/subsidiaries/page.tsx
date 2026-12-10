import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SubsidiariesInteractiveRow from "@/components/SubsidiariesInteractiveRow";

export const metadata: Metadata = {
  title: "Our Subsidiaries | BEMS GROUP",
  description:
    "Explore all 10 specialized subsidiaries of BEMS GROUP—each with its overview, services rendered, products, and official website.",
};

export default function SubsidiariesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-24">
        {/* Editorial Page Header */}
        <section className="pt-8 pb-10 md:pt-12 md:pb-12">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs text-ink-muted mb-5">
              <Link href="/" className="hover:text-brand transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-ink font-medium">Subsidiaries</span>
            </nav>

            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                BEMS GROUP Ecosystem
              </p>
              <h1 className="editorial-h1 text-[42px] sm:text-[58px] text-ink mb-4">
                Ten subsidiaries.{" "}
                <span className="italic text-brand">One shared vision.</span>
              </h1>
              <p className="text-[16px] sm:text-[18px] text-ink-secondary leading-relaxed">
                Each subsidiary plays a vital role in BEMS GROUP’s mission to provide
                comprehensive solutions. Choose any company in the row below to view its
                About profile, official website, Services Rendered, and Products.
              </p>
            </div>
          </div>
        </section>

        <Suspense
          fallback={
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-sm text-ink-muted">
              Loading BEMS GROUP subsidiaries...
            </div>
          }
        >
          <SubsidiariesInteractiveRow />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
