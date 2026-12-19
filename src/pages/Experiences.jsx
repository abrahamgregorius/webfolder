import Page from "../components/portfolio/Page.jsx";
import { revealDelay } from "../hooks/useReveal.js";
import { experience } from "../data/portfolio.js";

export default function Experiences() {
  return (
    <Page title="Experience" description="Past professional experiences.">
      <div className="pf-page-list">
        {experience.map((exp, index) => (
          <div
            key={exp.organization}
            className="pf-experience-entry pf-page-row"
            data-reveal=""
            style={revealDelay(index)}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
              <h3 className="pf-experience-title">{exp.role}</h3>
              <span className="pf-experience-date">{exp.period}</span>
            </div>
            <p className="pf-experience-role" style={{ margin: 0 }}>
              {exp.organization}
            </p>
            <ul className="pf-experience-entry-details">
              {exp.details.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Page>
  );
}
