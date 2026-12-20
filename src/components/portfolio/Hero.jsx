import { profile } from "../../data/portfolio.js";

export default function Hero() {
  return (
    <section className="pf-hero" style={{ borderTop: "none" }}>
      <div>
        <h1>
          Hi{" "}
          <img
            src="data:image/webp;base64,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"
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
      <div className="pf-portrait">
        <img
          src="/portrait.webp"
          alt="Portrait of Abraham Thio"
          width="460"
          height="575"
          decoding="async"
          fetchpriority="high"
        />
      </div>
    </section>
  );
}
