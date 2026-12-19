import { education } from "../../data/portfolio.js";
import { revealDelay } from "../../hooks/useReveal.js";

export default function Education() {
  return (
    <section id="education">
      <h2 className="pf-section-title">Education</h2>
      <div className="pf-list-grid">
        {education.map((entry, index) => (
          <div
            key={entry.institution}
            className="pf-experience-entry"
            data-reveal=""
            style={revealDelay(index)}
          >
            <div
              style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}
            >
              <h3 className="pf-experience-title">{entry.institution}</h3>
              <span className="pf-experience-date">{entry.period}</span>
            </div>
            <p className="pf-experience-role" style={{ margin: "5px 0 0" }}>
              {entry.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
