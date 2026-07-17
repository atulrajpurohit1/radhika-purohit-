import Link from "next/link";
import { cn } from "@/lib/utils";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import type { SocialLink } from "@/types";

const iconMap = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
};

type SocialIconsRowProps = {
  links: SocialLink[];
  className?: string;
};

export function SocialIconsRow({ links, className }: SocialIconsRowProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {links.map((link) => {
        const Icon = iconMap[link.icon];
        return (
          <Link
            key={link.label}
            href={link.href}
            aria-label={link.label}
            className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent"
          >
            <Icon className="size-4" aria-hidden />
          </Link>
        );
      })}
    </div>
  );
}
