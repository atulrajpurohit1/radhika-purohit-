import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { ImageField } from "@/types";

type AvatarGroupProps = {
  avatars: ImageField[];
  className?: string;
};

export function AvatarGroup({ avatars, className }: AvatarGroupProps) {
  return (
    <div className={cn("flex -space-x-3", className)}>
      {avatars.map((avatar, index) => (
        <Avatar
          key={avatar.src + index}
          className="size-12 border-2 border-background"
        >
          <AvatarImage src={avatar.src} alt={avatar.alt} />
          <AvatarFallback>{index + 1}</AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}
