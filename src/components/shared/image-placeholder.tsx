import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  label?: string;
  className?: string;
};

export function ImagePlaceholder({ label, className }: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 bg-muted text-muted-foreground",
        className,
      )}
    >
      <ImageIcon className="size-8 opacity-50" aria-hidden />
      {label ? (
        <span className="px-2 text-center text-xs opacity-70">{label}</span>
      ) : null}
    </div>
  );
}
