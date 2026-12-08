import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./ui.css";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string;
  size?: "sm" | "md" | "lg";
  variant?: "solid" | "outline" | "ghost";
}

export function IconButton({
  icon,
  label,
  size = "md",
  variant = "ghost",
  className = "",
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={["al-icon-button", `al-icon-button--${size}`, `al-icon-button--${variant}`, className].filter(Boolean).join(" ")}
      aria-label={label}
      title={props.title ?? label}
    >
      {icon}
    </button>
  );
}
