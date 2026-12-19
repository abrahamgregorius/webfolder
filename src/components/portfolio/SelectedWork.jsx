import { projects } from "../../data/portfolio.js";
import { revealDelay } from "../../hooks/useReveal.js";

export default function SelectedWork() {
  const { featured, secondary } = projects;

  return (
    <section id="work">
      <div className="pf-work-title-row" data-reveal>
        <h2 className="pf-section-title">Selected work</h2>
        <a className="pf-work-link" href="https://github.com/abrahamgregorius" target="_blank" rel="noopener noreferrer">
          More about my work ↗
        </a>
      </div>

      <article className="pf-featured" data-reveal style={revealDelay(1)}>
        <div className="pf-featured-image">
          <span className="pf-featured-placeholder">Product preview coming soon</span>
        </div>
        <div>
          <p className="pf-featured-category">{featured.category}</p>
          <h3 className="pf-featured-name">{featured.name}</h3>
          <p className="pf-featured-description">{featured.description}</p>
        </div>
      </article>

      <div className="pf-project-list">
        {secondary.map((project, index) => {
          const content = (
            <>
              <span className="pf-project-row-name">{project.name}</span>
              <span className="pf-project-row-description">
                {project.description}
              </span>
              <span className="pf-project-row-category">
                {project.category} {project.link ? "↗" : ""}
              </span>
            </>
          );
          const revealProps = {
            "data-reveal": "",
            style: revealDelay(index + 2),
          };
          return project.link ? (
            <a
              key={project.name}
              className="pf-project-row"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              {...revealProps}
            >
              {content}
            </a>
          ) : (
            <div key={project.name} className="pf-project-row" {...revealProps}>
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
