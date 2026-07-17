import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  align = "center",
  className,
}: SectionHeadingProps) {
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
      <h2 className="font-serif text-3xl leading-tight sm:text-4xl">{title}</h2>
    </div>
  );
}
