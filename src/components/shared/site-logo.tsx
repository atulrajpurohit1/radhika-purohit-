import { cn } from "@/lib/utils";
import type { SiteName } from "@/types";

type SiteLogoProps = {
  name: SiteName;
  className?: string;
};

export function SiteLogo({ name, className }: SiteLogoProps) {
  return (
    <span className={cn("font-serif", className)}>
      {name.first} <em className="italic">{name.last}</em>
    </span>
  );
}
