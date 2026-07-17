import Image from "next/image";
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
    <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden py-14 sm:min-h-[320px]">
      <Image
        src={banner.image.src}
        alt={banner.image.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative flex max-w-3xl flex-col items-center gap-2 px-6 text-center sm:gap-3">
        <span className="text-[10px] font-medium uppercase tracking-widest text-white/80 sm:text-xs">
          {banner.eyebrow}
        </span>
        <h3
          className={cn(
            "text-balance text-2xl leading-tight font-extrabold uppercase tracking-tight sm:text-4xl sm:leading-tight lg:text-5xl",
            colorClassMap[banner.colorToken],
          )}
        >
          {banner.title}
        </h3>
        <span className="text-[10px] font-medium uppercase tracking-widest text-white/80 sm:text-xs">
          {banner.subtitle}
        </span>
      </div>
    </div>
  );
}
