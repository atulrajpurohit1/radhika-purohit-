import Image from "next/image";
import { StatItem } from "@/components/shared/stat-item";
import { SocialIconsRow } from "@/components/shared/social-icons-row";
import { RichText } from "@/components/shared/rich-text";
import type { ImageField, SocialLink, Stat } from "@/types";

type HeroSectionProps = {
  eyebrow: string;
  heading: string;
  stat: Stat;
  image: ImageField;
  socialLinks: SocialLink[];
};

export function HeroSection({
  eyebrow,
  heading,
  stat,
  image,
  socialLinks,
}: HeroSectionProps) {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6">
          <span className="text-xs font-medium uppercase tracking-widest text-terracotta">
            {eyebrow}
          </span>

          <h1 className="text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
            <RichText text={heading} emphasisClassName="text-terracotta" />
          </h1>

          <StatItem {...stat} />

          <SocialIconsRow links={socialLinks} />
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 90vw"
            priority
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
