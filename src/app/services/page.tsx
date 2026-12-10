import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesCatalog from "@/components/ServicesCatalog";
import HomeCtaBanner from "@/components/HomeCtaBanner";
import EditorialPageBanner from "@/components/EditorialPageBanner";

export const metadata: Metadata = {
  title: "Our Services | BEMS GROUP – 12 Multi-Sector Solutions",
  description:
    "Explore all 12 service verticals offered by BEMS GROUP across Technology, Education, Oil & Gas, Telecoms, Media, Agriculture, Construction, Real Estate, Retail, Fashion, and Logistics.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-16">
        <EditorialPageBanner
          breadcrumb="Services"
          eyebrow="Comprehensive Capabilities"
          title={
            <>
              Solutions that drive{" "}
              <span className="italic text-[#FF7A33]">growth</span> across Africa.
            </>
          }
          description="Our services are crafted to meet the distinct needs of individuals, businesses, and public institutions—placing technology, sustainability, and operational efficiency at the forefront across all 12 sectors."
        />

        <ServicesCatalog />
        <HomeCtaBanner />
      </main>
      <Footer />
    </>
  );
}
