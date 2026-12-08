import type { AnchorHTMLAttributes, ReactNode } from "react";
import "./navigation.css";

export interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean;
  children: ReactNode;
}

export function NavLink({
  active = false,
  children,
  className = "",
  ...props
}: NavLinkProps) {
  return (
    <a
      {...props}
      className={[
        "al-nav-link",
        active && "al-nav-link--active",
        className,
      ].filter(Boolean).join(" ")}
      aria-current={active ? "page" : props["aria-current"]}
    >
      {children}
    </a>
  );
}

export default NavLink;
