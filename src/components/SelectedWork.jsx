import React from 'react';
import useProjectViewer from './useProjectViewer';
import { expandIcon } from './SiteNavigation';
import { projects } from './work';

export default function SelectedWork() {
  const { openProject, viewer } = useProjectViewer();

  return (
    <React.Fragment>
      <div className="gw-grid">
        {projects.map((project) => (
          <article key={project.name}>
            <figure className="cover" data-fit={project.coverFit}>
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
      {viewer}
    </React.Fragment>
  );
}
