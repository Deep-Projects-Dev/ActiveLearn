import type { HTMLAttributes, ReactNode } from "react";
import "./ui.css";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: "none" | "sm" | "md" | "lg";
  interactive?: boolean;
  as?: "div" | "article" | "section";
}

export function Card({ children, padding = "md", interactive = false, as: Element = "div", className = "", ...props }: CardProps) {
  return (
    <Element
      {...props}
      className={["al-card", `al-card--${padding}`, interactive && "al-card--interactive", className].filter(Boolean).join(" ")}
    >
      {children}
    </Element>
  );
}
