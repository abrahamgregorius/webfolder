import { skills } from "../../data/portfolio.js";
import { revealDelay } from "../../hooks/useReveal.js";

export default function Skills() {
  return (
    <section id="skills">
      <h2 className="pf-section-title">Technical skills</h2>
      <div className="pf-list-grid">
        {skills.map((skill, index) => (
          <div
            key={skill.label}
            className="pf-skill-entry"
            data-reveal=""
            style={revealDelay(index)}
          >
            <h3 className="pf-experience-title">{skill.label}</h3>
            <p className="pf-skill-items">{skill.items.join(" · ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
