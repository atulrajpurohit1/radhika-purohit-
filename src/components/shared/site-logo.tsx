import { cn } from "@/lib/utils";
import type { SiteName } from "@/types";

type SiteLogoProps = {
  name: SiteName;
  className?: string;
};

export function SiteLogo({ name, className }: SiteLogoProps) {
  return (
    <span className={cn("font-serif font-bold", className)}>
      {name.first} <em className="italic font-normal">{name.last}</em>
    </span>
  );
}
