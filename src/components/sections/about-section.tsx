import { StatItem } from "@/components/shared/stat-item";
import { aboutStats } from "@/data/home";

export function AboutSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="flex flex-col gap-8">
        <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-terracotta">
          <span className="h-px w-6 bg-terracotta" aria-hidden />
          About Me
        </span>

        <p className="max-w-3xl text-lg leading-relaxed sm:text-xl">
          I&apos;m Radhika Purohit —{" "}
          <span className="font-serif italic">
            an expressive arts therapist, educator and artist
          </span>
          . I work across studios, classrooms and policy rooms, using movement,
          sound, image and word to help people and institutions grow.
        </p>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {aboutStats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
