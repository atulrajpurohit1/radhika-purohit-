import { StatItem } from "@/components/shared/stat-item";
import { RichText } from "@/components/shared/rich-text";
import type { Stat } from "@/types";

type AboutSectionProps = {
  eyebrow: string;
  paragraph: string;
  stats: Stat[];
};

export function AboutSection({ eyebrow, paragraph, stats }: AboutSectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="flex flex-col gap-8">
        <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-terracotta">
          <span className="h-px w-6 bg-terracotta" aria-hidden />
          {eyebrow}
        </span>

        <p className="max-w-3xl text-lg leading-relaxed sm:text-xl">
          <RichText text={paragraph} emphasisClassName="font-serif" />
        </p>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
