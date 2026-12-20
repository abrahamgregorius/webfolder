import { profile } from "../../data/portfolio.js";

export default function Hero() {
  return (
    <section className="pf-hero" style={{ borderTop: "none" }}>
      <div>
        <h1>
          Hi{" "}
          <img
            src="/waving-hand.png"
            alt=""
            aria-hidden="true"
            width="96"
            height="96"
            className="pf-wave"
            decoding="async"
            fetchpriority="high"
          />
          , I&rsquo;m Abraham.
        </h1>
        <p className="pf-hero-description">
          A software engineer and product builder interested in applied AI,
          thoughtful engineering, and turning ideas into useful products.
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
      <div className="pf-portrait pf-portrait-placeholder" role="img" aria-label="Portrait placeholder">
        <span>Portrait coming soon</span>
      </div>
    </section>
  );
}
