import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ServicesSection } from "@/components/sections/services-section";
import { ExcellenceBannerSection } from "@/components/sections/excellence-banner-section";
import { TestimonialSection } from "@/components/sections/testimonial-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ExcellenceBannerSection />
      <TestimonialSection />
      <ContactSection />
    </>
  );
}
