import Navbar from "@/components/Navbar";
import HeroEditorial from "@/components/HeroEditorial";
import SubsidiaryMarquee from "@/components/SubsidiaryMarquee";
import FlagshipPlatformsStrip from "@/components/FlagshipPlatformsStrip";
import StickyEcosystemStack from "@/components/StickyEcosystemStack";
import FeaturedProjectsTabs from "@/components/FeaturedProjectsTabs";
import AboutFounderBand from "@/components/AboutFounderBand";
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
        <TestimonialsCarousel />
        <HomeFaqSection />
        <HomeCtaBanner />
      </main>
      <Footer />
    </>
  );
}
