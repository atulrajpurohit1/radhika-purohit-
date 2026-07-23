import { useId } from "react";
import { cn } from "@/lib/utils";

type CircularBadgeProps = {
  text: string;
  size?: number;
  className?: string;
};

export function CircularBadge({ text, size = 160, className }: CircularBadgeProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const pathId = `circular-badge-path-${rawId}`;
  const radius = size / 2;
  const textRadius = radius - 18;

  return (
    <div
      className={cn(
        "relative flex items-center justify-center rounded-full bg-background shadow-md",
        className,
      )}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full">
        <circle
          cx={radius}
          cy={radius}
          r={radius - 1}
          className="fill-none stroke-border"
          strokeWidth={1}
        />
        <path
          id={pathId}
          d={`M ${radius - textRadius}, ${radius} a ${textRadius},${textRadius} 0 1,1 ${
            textRadius * 2
          },0 a ${textRadius},${textRadius} 0 1,1 -${textRadius * 2},0`}
          fill="none"
        />
        <text className="fill-foreground text-[10px] font-medium uppercase tracking-[0.15em]">
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute size-3 rounded-full bg-foreground" />
    </div>
  );
}
