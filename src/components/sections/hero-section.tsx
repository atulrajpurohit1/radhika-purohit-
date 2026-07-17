import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { StatItem } from "@/components/shared/stat-item";
import { SocialIconsRow } from "@/components/shared/social-icons-row";
import { heroStat, socialLinks } from "@/data/home";

export function HeroSection() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6">
          <span className="text-xs font-medium uppercase tracking-widest text-terracotta">
            Therapy · Education · Research · Art
          </span>

          <h1 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Making space for what{" "}
            <span className="italic text-terracotta">words can&apos;t reach</span>.
          </h1>

          <StatItem {...heroStat} />

          <SocialIconsRow links={socialLinks} />
        </div>

        <div className="relative">
          <ImagePlaceholder
            label="Radhika Purohit portrait"
            className="aspect-[4/5] w-full rounded-3xl"
          />
        </div>
      </div>
    </section>
  );
}
