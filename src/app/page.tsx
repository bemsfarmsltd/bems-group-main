import Navbar from "@/components/Navbar";
import HeroEditorial from "@/components/HeroEditorial";
import SubsidiaryMarquee from "@/components/SubsidiaryMarquee";
import FlagshipPlatformsStrip from "@/components/FlagshipPlatformsStrip";
import StickyEcosystemStack from "@/components/StickyEcosystemStack";
import FeaturedProjectsTabs from "@/components/FeaturedProjectsTabs";
import AboutFounderBand from "@/components/AboutFounderBand";
import AwardsGallery from "@/components/AwardsGallery";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import HomeFaqSection from "@/components/HomeFaqSection";
import HomeCtaBanner from "@/components/HomeCtaBanner";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <HeroEditorial />
        <SubsidiaryMarquee />
        <FlagshipPlatformsStrip />
        <StickyEcosystemStack />
        <FeaturedProjectsTabs />
        <AboutFounderBand />
        <section className="py-20 md:py-24 bg-page border-b border-hairline">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <AwardsGallery variant="preview" />
          </div>
        </section>
        <TestimonialsCarousel />
        <HomeFaqSection />
        <HomeCtaBanner />
      </main>
      <Footer />
    </>
  );
}
