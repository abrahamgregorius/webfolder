import { useState } from "react";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/blog", label: "Blog" },
  { href: "/#experience", label: "Experience" },
  { href: "/#achievements", label: "Achievements" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="pf-header">
      <a href="/" className="pf-logo">
        abraham
      </a>
      <nav className="pf-nav">
        <a href="/#about">About</a>
        <a href="/#work">Work</a>
        <a href="/blog">Blog</a>
        <a href="/#experience" className="pf-nav-hide">Experience</a>
        <a href="/#achievements" className="pf-nav-hide">Achievements</a>
        <a href="/#contact">Contact</a>
        <button
          type="button"
          className={`pf-menu-button${open ? " pf-menu-button-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </nav>
      <div className={`pf-menu${open ? " pf-menu-open" : ""}`}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}
