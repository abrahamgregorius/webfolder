import { profile } from "../../data/portfolio.js";

export default function Footer() {
  return (
    <footer className="pf-footer" id="contact" data-reveal>
      <h2>Have something in mind?</h2>
      <div className="pf-footer-links">
        <a href={profile.email}>Email</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
