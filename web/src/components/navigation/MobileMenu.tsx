import type { ReactNode } from "react";
import "./navigation.css";

export interface MobileMenuItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface MobileMenuProps {
  open: boolean;
  items: MobileMenuItem[];
  onClose: () => void;
  footer?: ReactNode;
}

export function MobileMenu({ open, items, onClose, footer }: MobileMenuProps) {
  if (!open) return null;

  return (
    <div className="al-mobile-menu-layer">
      <button
        className="al-mobile-menu-backdrop"
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
      />
      <nav className="al-mobile-menu" aria-label="Mobile navigation">
        <div className="al-mobile-menu__header">
          <span className="al-mobile-menu__heading">Menu</span>
          <button
            className="al-mobile-menu__close"
            type="button"
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="al-mobile-menu__links">
          {items.map((item) => (
            <a
              key={`${item.href}-${item.label}`}
              href={item.href}
              className={`al-mobile-menu__link${item.active ? " is-active" : ""}`}
              aria-current={item.active ? "page" : undefined}
              onClick={onClose}
            >
              {item.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>

        {footer && <div className="al-mobile-menu__footer">{footer}</div>}
      </nav>
    </div>
  );
}

export default MobileMenu;
