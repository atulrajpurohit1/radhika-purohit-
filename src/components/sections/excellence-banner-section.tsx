import { SectionHeading } from "@/components/shared/section-heading";
import { FullBleedBanner } from "@/components/sections/full-bleed-banner";
import { bannerItems } from "@/data/home";

export function ExcellenceBannerSection() {
  return (
    <section className="py-16 lg:py-24">
      <SectionHeading
        eyebrow="Three Threads, One Practice"
        title="Excellence in Every Project"
        className="mx-auto mb-12 max-w-7xl px-4 sm:px-6 lg:px-8"
      />
      <div className="flex flex-col">
        {bannerItems.map((banner) => (
          <FullBleedBanner key={banner.id} banner={banner} />
        ))}
      </div>
    </section>
  );
}
