import { cn } from "@/lib/utils";
import { RichText } from "@/components/shared/rich-text";

type SectionHeadingProps = {
  eyebrow: string;
  heading: string;
  align?: "left" | "center";
  level?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  heading,
  align = "center",
  level = "h2",
  className,
}: SectionHeadingProps) {
  const Heading = level;

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-terracotta">
        <span className="h-px w-6 bg-terracotta" aria-hidden />
        {eyebrow}
      </span>
      <Heading className="text-balance font-serif text-3xl leading-tight sm:text-4xl">
        <RichText text={heading} />
      </Heading>
    </div>
  );
}
