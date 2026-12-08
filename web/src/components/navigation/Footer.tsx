import type { ReactNode } from "react";
import "./navigation.css";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterProps {
  brand?: ReactNode;
  brandHref?: string;
  description?: string;
  groups?: FooterLinkGroup[];
  copyright?: string;
  tagline?: string;
  bottomLinks?: FooterLink[];
  className?: string;
}

const defaultGroups: FooterLinkGroup[] = [
  {
    title: "Discover",
    links: [
      { label: "Explore", href: "/explore" },
      { label: "Topics", href: "/topics" },
      { label: "Research", href: "/research" },
    ],
  },
  {
    title: "Participate",
    links: [
      { label: "Teach", href: "/teach" },
      { label: "Contribute", href: "/contribute" },
      { label: "Community", href: "/community" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our story", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Guidelines", href: "/guidelines" },
    ],
  },
];

const defaultBottomLinks: FooterLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function Footer({
  brand = (
    <span className="al-footer__brand-lockup">
      <img className="home-brand-logo" src="/logo.svg" alt="" />
      <span>ActiveLearn<span className="al-footer__period">.</span></span>
    </span>
  ),
  brandHref = "/",
  description = "A little more wonder in the world.",
  groups = defaultGroups,
  copyright = `© ${new Date().getFullYear()} ActiveLearn`,
  tagline = "Wonder · Explore · Create",
  bottomLinks = defaultBottomLinks,
  className = "",
}: FooterProps) {
  return (
    <footer className={["al-footer", className].filter(Boolean).join(" ")}>
      <div className="al-footer__main">
        <div className="al-footer__identity">
          <a className="al-footer__brand" href={brandHref} aria-label="ActiveLearn home">
            {brand}
          </a>
          {description && <p className="al-footer__description">{description}</p>}
        </div>

        <div className="al-footer__groups">
          {groups.map((group) => (
            <nav
              className="al-footer__group"
              aria-label={group.title}
              key={group.title}
            >
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="al-footer__bottom">
        <span>{copyright}</span>
        <span className="al-footer__tagline">{tagline}</span>
        {bottomLinks.length > 0 && (
          <nav className="al-footer__legal" aria-label="Legal">
            {bottomLinks.map((link) => (
              <a href={link.href} key={`${link.href}-${link.label}`}>{link.label}</a>
            ))}
          </nav>
        )}
      </div>
    </footer>
  );
}

export default Footer;
