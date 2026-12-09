import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { ExperienceShowcaseSection } from "@/components/landing/ExperienceShowcaseSection";
import { BouquetGallerySection } from "@/components/landing/BouquetGallerySection";
import { MemoryExamplesSection } from "@/components/landing/MemoryExamplesSection";
import { WhySpecialSection } from "@/components/landing/WhySpecialSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { FaqSection } from "@/components/landing/FaqSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F4] text-[#49343E]">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <HowItWorksSection />
        <ExperienceShowcaseSection />
        <BouquetGallerySection />
        <MemoryExamplesSection />
        <WhySpecialSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
