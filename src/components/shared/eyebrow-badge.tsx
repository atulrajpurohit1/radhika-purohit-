import { cn } from "@/lib/utils";

type EyebrowBadgeProps = {
  text: string;
  className?: string;
};

export function EyebrowBadge({ text, className }: EyebrowBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-fit w-fit items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium uppercase tracking-widest text-foreground",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-terracotta" aria-hidden />
      {text}
    </span>
  );
}
