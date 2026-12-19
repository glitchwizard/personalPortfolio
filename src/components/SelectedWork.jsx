import React, { useState } from 'react';
import ProjectViewer from './ProjectViewer';
import { expandIcon, PageLink } from './SiteNavigation';
import { projects } from './work';

export default function SelectedWork() {
  const [active, setActive] = useState(null);

  function openProject(event, project) {
    event.currentTarget.focus({ preventScroll: true });
    setActive(project);
  }

  return (
    <React.Fragment>
      <div className="gw-grid">
        {projects.map((project) => (
          <article key={project.name}>
            <figure className="cover">
              <img loading="lazy" src={project.cover} alt="" width="960" height="624" />
            </figure>
            <div className="gw-meta gw-mono">
              <span>{project.field}</span>
              <span>{project.years}</span>
            </div>
            <h3>
              <button
                type="button"
                className="work-open"
                aria-haspopup="dialog"
                onClick={(event) => openProject(event, project)}
              >
                {project.name} {expandIcon}
              </button>
            </h3>
            <p className="desc">{project.description}</p>
          </article>
        ))}
      </div>
      {active && (
        <ProjectViewer
          name={active.name}
          onClose={() => setActive(null)}
          footer={<PageLink href="#Portfolio">Selected work ↑</PageLink>}
        >
          <div className="project-overview">
            <header>
              <p className="gw-mono">{active.field} · {active.years}</p>
              <h2>{active.name}</h2>
            </header>
            <picture
              className="project-visual project-frame"
              data-portrait={active.screenshot.height > active.screenshot.width}
            >
              {active.mobileScreenshot && (
                <source media="(max-width: 570px)" {...active.mobileScreenshot} />
              )}
              <img {...active.screenshot} />
            </picture>
            <div className="project-story">
              {active.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </ProjectViewer>
      )}
    </React.Fragment>
  );
}
