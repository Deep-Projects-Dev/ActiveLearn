import { useState } from "react";
import type { ReactNode } from "react";
import { NavLink } from "./NavLink";
import { MobileMenu, type MobileMenuItem } from "./MobileMenu";
import "./navigation.css";

export interface NavbarItem extends MobileMenuItem {}

export interface NavbarProps {
  brand?: ReactNode;
  brandHref?: string;
  items: NavbarItem[];
  action?: ReactNode;
  sticky?: boolean;
  className?: string;
}

export function Navbar({
  brand = "ActiveLearn",
  brandHref = "/",
  items,
  action,
  sticky = true,
  className = "",
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        className={[
          "al-navbar",
          sticky && "al-navbar--sticky",
          className,
        ].filter(Boolean).join(" ")}
      >
        <div className="al-navbar__inner">
          <a className="al-navbar__brand" href={brandHref} aria-label="ActiveLearn home">
            <img className="home-brand-logo" src="/logo.svg" alt="" />
            <span>{brand}</span>
          </a>

          <nav className="al-navbar__links" aria-label="Main navigation">
            {items.map((item) => (
              <NavLink
                key={`${item.href}-${item.label}`}
                href={item.href}
                active={item.active}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="al-navbar__actions">
            {action}
            <button
              className="al-navbar__menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        items={items}
        onClose={() => setMenuOpen(false)}
        footer={action}
      />
    </>
  );
}

export default Navbar;
