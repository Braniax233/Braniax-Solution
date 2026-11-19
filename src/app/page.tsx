import { HeroSection } from "@/components/sections/home/HeroSection";
import { ServicesSection } from "@/components/sections/home/ServicesSection";
import { MetricsSection } from "@/components/sections/home/MetricsSection";
import { ProcessSection } from "@/components/sections/home/ProcessSection";
import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection";
import { CTASection } from "@/components/sections/home/CTASection";

export const metadata = {
  title: "Braniax Solutions | Innovative Software & Design Agency",
  description:
    "Braniax Solutions delivers innovative software engineering, UI/UX architecture, motion design, and brand development to elevate forward-thinking businesses.",
};

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Services Section with Sticky Stacked Cards */}
      <ServicesSection />

      {/* 3. Performance Metrics Section */}
      <MetricsSection />

      {/* 4. Process Section (The Braniax Formula) */}
      <ProcessSection />

      {/* 5. Client Testimonials Section */}
      <TestimonialsSection />

      {/* 6. Call To Action Section */}
      <CTASection />
    </div>
  );
}
