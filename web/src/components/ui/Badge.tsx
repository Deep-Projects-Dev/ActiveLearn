import type { HTMLAttributes, ReactNode } from "react";
import "./ui.css";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  tone?: "neutral" | "primary" | "success" | "warning" | "danger" | "info";
  size?: "sm" | "md";
  dot?: boolean;
}

export function Badge({ children, tone = "neutral", size = "md", dot = false, className = "", ...props }: BadgeProps) {
  return (
    <span {...props} className={["al-badge", `al-badge--${tone}`, `al-badge--${size}`, className].filter(Boolean).join(" ")}>
      {dot && <span className="al-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
