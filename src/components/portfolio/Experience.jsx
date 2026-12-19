import { experience } from "../../data/portfolio.js";
import { revealDelay } from "../../hooks/useReveal.js";

export default function Experience() {
  return (
    <section id="experience">
      <h2 className="pf-section-title">Experience</h2>
      <div className="pf-list-grid">
        {experience.map((entry, index) => (
          <div
            key={entry.organization}
            className="pf-experience-entry"
            data-reveal=""
            style={revealDelay(index)}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
              <h3 className="pf-experience-title">{entry.organization}</h3>
              <span className="pf-experience-date">{entry.period}</span>
            </div>
            <p className="pf-experience-role" style={{ margin: 0 }}>
              {entry.role}
            </p>
          </div>
        ))}
      </div>
      <a className="pf-section-more" href="/experiences">
        View all experiences <span aria-hidden="true">&rarr;</span>
      </a>
    </section>
  );
}
