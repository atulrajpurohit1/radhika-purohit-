import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { cn } from "@/lib/utils";
import type { BannerItem } from "@/types";

const colorClassMap: Record<BannerItem["colorToken"], string> = {
  yellow: "text-banner-yellow",
  blue: "text-banner-blue",
  pink: "text-banner-pink",
  orange: "text-banner-orange",
};

type FullBleedBannerProps = {
  banner: BannerItem;
};

export function FullBleedBanner({ banner }: FullBleedBannerProps) {
  return (
    <div className="relative flex h-[260px] items-center justify-center overflow-hidden sm:h-[320px]">
      <ImagePlaceholder label={banner.title} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative flex flex-col items-center gap-2 text-center">
        <span className="text-xs font-medium uppercase tracking-widest text-white/80">
          {banner.eyebrow}
        </span>
        <h3
          className={cn(
            "px-4 text-3xl font-extrabold uppercase tracking-tight sm:text-5xl",
            colorClassMap[banner.colorToken],
          )}
        >
          {banner.title}
        </h3>
        <span className="text-xs font-medium uppercase tracking-widest text-white/80">
          {banner.subtitle}
        </span>
      </div>
    </div>
  );
}
