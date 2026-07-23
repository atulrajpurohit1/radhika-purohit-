import Image from "next/image";
import { StatItem } from "@/components/shared/stat-item";
import { SocialIconsRow } from "@/components/shared/social-icons-row";
import { CircularBadge } from "@/components/shared/circular-badge";
import { RichText } from "@/components/shared/rich-text";
import type { ImageField, SocialLink, Stat } from "@/types";

type HeroAboutSectionProps = {
  hero: {
    eyebrow: string;
    headingLines: string[];
    badgeText: string;
    stat: Stat;
    image: ImageField;
  };
  about: {
    eyebrow: string;
    paragraph: string;
    stats: Stat[];
  };
  socialLinks: SocialLink[];
};

export function HeroAboutSection({ hero, about, socialLinks }: HeroAboutSectionProps) {
  return (
    <section className="relative bg-background">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[440px] rounded-b-[64px] bg-hero-bg sm:h-[480px] lg:h-[520px] lg:rounded-b-[80px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 pt-14 lg:grid-cols-2 lg:gap-8 lg:pr-24 lg:pt-16">
          <div className="flex flex-col justify-between gap-10 lg:pb-16">
            <div className="flex flex-col gap-6">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-foreground/70">
                {hero.eyebrow}
              </span>

              <h1 className="text-balance font-serif text-4xl font-bold leading-[1.15] text-foreground sm:text-5xl lg:text-6xl">
                {hero.headingLines.map((line, index) => (
                  <span key={index} className="block w-fit">
                    <RichText text={line} emphasisClassName="text-terracotta" />
                  </span>
                ))}
              </h1>
            </div>

            <StatItem {...hero.stat} />
          </div>

          <div className="relative mx-auto flex w-full max-w-[420px] justify-center lg:absolute lg:right-0 lg:top-16 lg:mx-0 lg:block lg:w-[420px] lg:max-w-none lg:justify-normal">
            <div
              aria-hidden
              className="absolute -top-12 right-4 size-[420px] rounded-full bg-hero-circle sm:size-[480px] lg:-top-16 lg:right-0 lg:size-[520px]"
            />

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[200px]">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                priority
                className="object-cover object-top"
              />
            </div>

            <CircularBadge
              text={hero.badgeText}
              size={140}
              className="absolute -right-4 top-6 hidden lg:flex"
            />
          </div>
        </div>

        <div className="grid gap-8 pb-16 pt-16 lg:grid-cols-[220px_1fr] lg:gap-x-16 lg:pb-24 lg:pt-40">
          <span className="inline-flex h-fit w-fit items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium uppercase tracking-widest text-foreground">
            <span className="size-1.5 rounded-full bg-terracotta" aria-hidden />
            {about.eyebrow}
          </span>

          <div className="flex flex-col gap-10">
            <p className="max-w-3xl text-balance font-serif text-2xl font-medium leading-snug text-foreground sm:text-[28px]">
              <RichText text={about.paragraph} />
            </p>

            <div className="flex flex-wrap gap-x-16 gap-y-8">
              {about.stats.map((stat) => (
                <StatItem key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </div>

        <SocialIconsRow
          links={socialLinks}
          orientation="column"
          className="absolute right-0 top-[260px] hidden lg:flex"
        />
      </div>
    </section>
  );
}
