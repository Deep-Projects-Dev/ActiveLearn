import type { HTMLAttributes } from "react";
import "./ui.css";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  name: string;
  src?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
}

function getInitials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
}

export function Avatar({ name, src, size = "md", className = "", ...props }: AvatarProps) {
  return (
    <span {...props} className={["al-avatar", `al-avatar--${size}`, className].filter(Boolean).join(" ")} role="img" aria-label={name}>
      {src ? <img src={src} alt="" /> : <span aria-hidden="true">{getInitials(name) || "?"}</span>}
    </span>
  );
}
