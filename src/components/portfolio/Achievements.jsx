import { achievements } from "../../data/portfolio.js";

export default function Achievements() {
  return (
    <section id="achievements">
      <h2 className="pf-section-title">Achievements</h2>
      <div className="pf-list-grid">
        {achievements.map((entry) => (
          <div key={entry.name} className="pf-achievement-entry">
            <span className="pf-achievement-name">{entry.name}</span>
            <span className="pf-achievement-recognition">{entry.recognition}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
