import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SubsidiariesInteractiveRow from "@/components/SubsidiariesInteractiveRow";
import EditorialPageBanner from "@/components/EditorialPageBanner";

export const metadata: Metadata = {
  title: "Our Subsidiaries | BEMS GROUP",
  description:
    "Explore all 11 specialized subsidiaries of BEMS GROUP—each with its overview, services rendered, products, and official website.",
};

export default function SubsidiariesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-16">
        <EditorialPageBanner
          breadcrumb="Subsidiaries"
          eyebrow="BEMS GROUP Ecosystem"
          title={
            <>
              Eleven subsidiaries.{" "}
              <span className="italic text-[#FF7A33]">One shared vision.</span>
            </>
          }
          description="Each subsidiary plays a vital role in BEMS GROUP’s mission to provide comprehensive solutions. Choose any company in the row below to view its About profile, official website, Services Rendered, and Products."
        />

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
