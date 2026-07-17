import { SectionHeading } from "@/components/shared/section-heading";
import { FullBleedBanner } from "@/components/sections/full-bleed-banner";
import type { BannerItem } from "@/types";

type ExcellenceBannerSectionProps = {
  eyebrow: string;
  heading: string;
  banners: BannerItem[];
};

export function ExcellenceBannerSection({
  eyebrow,
  heading,
  banners,
}: ExcellenceBannerSectionProps) {
  return (
    <section className="py-16 lg:py-24">
      <SectionHeading
        eyebrow={eyebrow}
        heading={heading}
        className="mx-auto mb-12 max-w-7xl px-4 sm:px-6 lg:px-8"
      />
      <div className="flex flex-col">
        {banners.map((banner) => (
          <FullBleedBanner key={banner.id} banner={banner} />
        ))}
      </div>
    </section>
  );
}
