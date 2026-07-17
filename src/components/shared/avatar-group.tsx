import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type AvatarGroupProps = {
  avatars: string[];
  className?: string;
};

export function AvatarGroup({ avatars, className }: AvatarGroupProps) {
  return (
    <div className={cn("flex -space-x-3", className)}>
      {avatars.map((src, index) => (
        <Avatar key={src + index} className="size-12 border-2 border-background">
          <AvatarImage src={src} alt="" />
          <AvatarFallback>{index + 1}</AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}
