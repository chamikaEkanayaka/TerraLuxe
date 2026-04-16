import { AboutSnippet } from "@/components/home/AboutSnippet";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { CtaBanner } from "@/components/home/CtaBanner";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { HeroSection } from "@/components/home/HeroSection";
import { LatestPropertiesStrip } from "@/components/home/LatestPropertiesStrip";
import { StatsStrip } from "@/components/home/StatsStrip";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyTerraLuxe } from "@/components/home/WhyTerraLuxe";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <HeroSection />

      <StatsStrip />

      <FeaturedProperties />

      <CategoryShowcase />

      <AboutSnippet />

      <WhyTerraLuxe />

      <Testimonials />

      <LatestPropertiesStrip />

      <CtaBanner />
    </div>
  );
}
