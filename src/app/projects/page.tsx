import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsEditorial from "@/components/ProjectsEditorial";
import HomeCtaBanner from "@/components/HomeCtaBanner";

export const metadata: Metadata = {
  title: "Projects & Case Studies | BEMS GROUP",
  description:
    "Explore flagship BEMS GROUP projects and case studies across construction, technology, agribusiness, energy, and real estate.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-24">
        <section className="pt-8 pb-12 md:pt-12 md:pb-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs text-ink-muted mb-5">
              <Link href="/" className="hover:text-brand transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-ink font-medium">Projects</span>
            </nav>

            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Portfolio &amp; Impact
              </p>
              <h1 className="editorial-h1 text-[42px] sm:text-[60px] text-ink mb-5">
                300+ projects{" "}
                <span className="italic text-brand">delivered</span> across Africa.
              </h1>
              <p className="text-[16px] sm:text-[18px] text-ink-secondary leading-relaxed">
                Real-world infrastructure, digital platforms, sustainable farming
                expansions, and energy solutions executed by our operating companies.
              </p>
            </div>
          </div>
        </section>

        <ProjectsEditorial />
        <HomeCtaBanner />
      </main>
      <Footer />
    </>
  );
}
