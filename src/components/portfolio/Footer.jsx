import { profile } from "../../data/portfolio.js";

// Only real destinations — the spec forbids dead links.
const columns = [
  {
    heading: "Projects",
    links: [
      { label: "Selected Work", href: "/#work" },
      { label: "Projects", href: "/projects" },
      {
        label: "Open Source",
        href: "https://github.com/abrahamgregorius?tab=repositories",
        external: true,
      },
    ],
  },
  {
    heading: "Experience",
    links: [
      { label: "Spearhead", href: "/#work" },
      { label: "Eventber", href: "/experiences" },
      { label: "Fortrust", href: "/#experience" },
      { label: "Leadership", href: "/achievements" },
      { label: "Achievements", href: "/achievements" },
    ],
  },
  {
    heading: "Elsewhere",
    links: [
      { label: "GitHub", href: profile.github, external: true },
      { label: "LinkedIn", href: profile.linkedin, external: true },
      { label: "Email", href: profile.email },
    ],
  },
  {
    heading: "Background",
    links: [
      { label: "Computer Science", href: "/#education" },
      { label: "Intelligent Systems", href: "/#skills" },
      { label: "BINUS University", href: "/#education" },
      { label: "Jakarta, Indonesia", href: null },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="pf-footer" id="contact" data-reveal>
      <div className="pf-container">
        <nav className="pf-footer-navigation" aria-label="Footer">
          {columns.map((column) => (
            <section key={column.heading} className="pf-footer-column">
              <h2 className="pf-footer-heading">{column.heading}</h2>
              <ul className="pf-footer-links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a
                        className="pf-footer-link"
                        href={link.href}
                        {...(link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <span className="pf-footer-link pf-footer-plain">
                        {link.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>

        <div className="pf-footer-status">
          <div className="pf-footer-availability">
            <span className="pf-availability-indicator" aria-hidden="true" />
            <span>Available for opportunities</span>
          </div>
          <div className="pf-footer-socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={profile.email}>Email</a>
          </div>
        </div>

        <p className="pf-footer-wordmark">abraham</p>

        <div className="pf-footer-bottom">
          <span>Building things that matter.</span>
          <span>© 2026 Abraham Thio</span>
        </div>
      </div>
    </footer>
  );
}
