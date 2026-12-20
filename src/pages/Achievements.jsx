import Page from "../components/portfolio/Page.jsx";
import { revealDelay } from "../hooks/useReveal.js";
import { achievementGroups } from "../data/portfolio.js";

export default function Achievements() {
  return (
    <Page title="Achievements" description="Highlights of my personal achievements.">
      <div className="pf-page-list">
        {achievementGroups.map((group, groupIndex) => (
          <div key={group.year}>
            <h2 className="pf-page-year" data-reveal="">
              {group.year}
            </h2>
            {group.items.map((item, index) => (
              <div
                key={item.name}
                className="pf-page-row"
                data-reveal=""
                style={revealDelay(index + groupIndex)}
              >
                <div className="pf-page-row-description" style={{ marginTop: 0 }}>
                  {item.name}
                  <span className="pf-achievement-recognition">
                    {" "}
                    | {item.recognition}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Page>
  );
}
