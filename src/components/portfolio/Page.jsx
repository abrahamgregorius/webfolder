import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import useReveal from "../../hooks/useReveal.js";

export default function Page({ title, description, children }) {
  useReveal();
  return (
    <div className="portfolio" id="top">
      <div className="pf-container">
        <Header />
        <main>
          <section className="pf-hero pf-page-hero" style={{ borderTop: "none" }}>
            <div>
              <h1>{title}</h1>
              {description ? <p className="pf-hero-description">{description}</p> : null}
            </div>
          </section>
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}

export function PageLink({ href, children, external, style, ...rest }) {
  if (!href) {
    return (
      <span className="pf-page-row" style={style} {...rest}>
        {children}
      </span>
    );
  }
  return (
    <a
      className="pf-page-row"
      href={href}
      style={style}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
