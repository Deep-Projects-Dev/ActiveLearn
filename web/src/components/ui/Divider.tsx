import type { HTMLAttributes } from "react";
import "./ui.css";

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
  spacing?: "none" | "sm" | "md" | "lg";
}

export function Divider({ orientation = "horizontal", spacing = "md", className = "", ...props }: DividerProps) {
  return (
    <hr
      {...props}
      aria-orientation={orientation}
      className={["al-divider", `al-divider--${orientation}`, `al-divider--${spacing}`, className].filter(Boolean).join(" ")}
    />
  );
}
