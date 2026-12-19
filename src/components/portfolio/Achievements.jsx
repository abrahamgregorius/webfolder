import { achievements } from "../../data/portfolio.js";
import { revealDelay } from "../../hooks/useReveal.js";

export default function Achievements() {
  return (
    <section id="achievements">
      <h2 className="pf-section-title">Achievements</h2>
      <div className="pf-list-grid">
        {achievements.map((entry, index) => (
          <div
            key={entry.name}
            className="pf-achievement-entry"
            data-reveal=""
            style={revealDelay(index)}
          >
            <span className="pf-achievement-name">{entry.name}</span>
            <span className="pf-achievement-recognition">{entry.recognition}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
