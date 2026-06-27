import { Hero } from "@/components/sections/Hero";
import { OurStoryStrip } from "@/components/sections/OurStoryStrip";
import { SeasonalSection } from "@/components/sections/SeasonalSection";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { TheSpace } from "@/components/sections/TheSpace";
import { VisitUs } from "@/components/sections/VisitUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <OurStoryStrip />
      <SeasonalSection />
      <SignatureDishes />
      <TheSpace />
      <VisitUs />
    </>
  );
}
