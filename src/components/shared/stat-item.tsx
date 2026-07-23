import { cn } from "@/lib/utils";
import type { Stat } from "@/types";

type StatItemProps = Stat & {
  className?: string;
};

export function StatItem({ value, label, className }: StatItemProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className="font-serif text-4xl font-bold sm:text-5xl">{value}</span>
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  );
}
