import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesCatalog from "@/components/ServicesCatalog";
import HomeCtaBanner from "@/components/HomeCtaBanner";

export const metadata: Metadata = {
  title: "Our Services | BEMS GROUP – 12 Multi-Sector Solutions",
  description:
    "Explore all 12 service verticals offered by BEMS GROUP across Technology, Education, Oil & Gas, Telecoms, Media, Agriculture, Construction, Real Estate, Retail, Fashion, and Logistics.",
};

export default function ServicesPage() {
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
              <span className="text-ink font-medium">Services</span>
            </nav>

            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Comprehensive Capabilities
              </p>
              <h1 className="editorial-h1 text-[42px] sm:text-[60px] text-ink mb-5">
                Solutions that drive{" "}
                <span className="italic text-brand">growth</span> across Africa.
              </h1>
              <p className="text-[16px] sm:text-[18px] text-ink-secondary leading-relaxed">
                Our services are crafted to meet the distinct needs of individuals,
                businesses, and public institutions—placing technology, sustainability,
                and operational efficiency at the forefront across all 12 sectors.
              </p>
            </div>
          </div>
        </section>

        <ServicesCatalog />
        <HomeCtaBanner />
      </main>
      <Footer />
    </>
  );
}
