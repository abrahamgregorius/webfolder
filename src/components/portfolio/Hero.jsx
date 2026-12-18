import { profile } from "../../data/portfolio.js";
import portrait from "../../assets/profile.webp";

export default function Hero() {
  return (
    <section className="pf-hero" style={{ borderTop: "none" }}>
      <div>
        <p className="pf-location">
          <span className="pf-location-dot" aria-hidden="true"></span>
          {profile.location}
        </p>
        <h1>
          Building software.
          <br />
          Exploring what&rsquo;s next.
        </h1>
        <p className="pf-hero-description">
          I&rsquo;m Abraham, a software engineer and product builder interested
          in applied AI, thoughtful engineering, and turning ideas into useful
          products.
        </p>
        <div className="pf-socials">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href={profile.email}>Email ↗</a>
        </div>
      </div>
      <img
        className="pf-portrait"
        src={portrait}
        alt="Portrait of Abraham Thio"
        width="230"
        height="287"
      />
    </section>
  );
}
