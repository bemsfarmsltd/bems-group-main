import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsEditorial from "@/components/ProjectsEditorial";
import HomeCtaBanner from "@/components/HomeCtaBanner";
import EditorialPageBanner from "@/components/EditorialPageBanner";

export const metadata: Metadata = {
  title: "Projects & Case Studies | BEMS GROUP",
  description:
    "Explore flagship BEMS GROUP projects and case studies across construction, technology, agribusiness, energy, and real estate.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-16">
        <EditorialPageBanner
          breadcrumb="Projects"
          eyebrow="Portfolio & Impact"
          title={
            <>
              Proven projects{" "}
              <span className="italic text-[#FF7A33]">delivered</span> across Africa.
            </>
          }
          description="Real-world infrastructure, digital platforms, sustainable farming expansions, and energy solutions executed by our operating companies."
        />

        <ProjectsEditorial />
        <HomeCtaBanner />
      </main>
      <Footer />
    </>
  );
}
