import type { HTMLAttributes } from "react";
import "./ui.css";

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  width?: string | number;
  height?: string | number;
  circle?: boolean;
}

export function Skeleton({ width = "100%", height = "1rem", circle = false, className = "", style, ...props }: SkeletonProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={["al-skeleton", circle && "al-skeleton--circle", className].filter(Boolean).join(" ")}
      style={{ width, height, ...style }}
    />
  );
}
