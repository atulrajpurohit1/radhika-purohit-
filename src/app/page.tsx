import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ServicesSection } from "@/components/sections/services-section";
import { ExcellenceBannerSection } from "@/components/sections/excellence-banner-section";
import { TestimonialSection } from "@/components/sections/testimonial-section";
import { ContactSection } from "@/components/sections/contact-section";
import {
  aboutContent,
  contactContent,
  excellenceContent,
  heroContent,
  servicesContent,
  socialLinks,
  testimonialContent,
} from "@/data/home";

export default function Home() {
  return (
    <>
      <HeroSection
        eyebrow={heroContent.eyebrow}
        heading={heroContent.heading}
        stat={heroContent.stat}
        image={heroContent.image}
        socialLinks={socialLinks}
      />
      <AboutSection
        eyebrow={aboutContent.eyebrow}
        paragraph={aboutContent.paragraph}
        stats={aboutContent.stats}
      />
      <ServicesSection
        eyebrow={servicesContent.eyebrow}
        heading={servicesContent.heading}
        services={servicesContent.services}
      />
      <ExcellenceBannerSection
        eyebrow={excellenceContent.eyebrow}
        heading={excellenceContent.heading}
        banners={excellenceContent.banners}
      />
      <TestimonialSection
        eyebrow={testimonialContent.eyebrow}
        heading={testimonialContent.heading}
        testimonial={testimonialContent.testimonial}
      />
      <ContactSection
        eyebrow={contactContent.eyebrow}
        heading={contactContent.heading}
        image={contactContent.image}
        socialLinks={socialLinks}
      />
    </>
  );
}
