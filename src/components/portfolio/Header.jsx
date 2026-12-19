import { profile } from "../../data/portfolio.js";

export default function Header() {
  return (
    <header className="pf-header">
      <a href="/" className="pf-logo">
        {profile.name}
      </a>
      <nav className="pf-nav">
        <a href="/#about">About</a>
        <a href="/#work">Work</a>
        <a href="/#experience" className="pf-nav-hide">Experience</a>
        <a href="/#achievements" className="pf-nav-hide">Achievements</a>
        <a href="/#contact">Contact</a>
      </nav>
    </header>
  );
}
