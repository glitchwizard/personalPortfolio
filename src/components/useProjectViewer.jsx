import React, { useState } from 'react';
import ProjectViewer from './ProjectViewer';
import { externalArrow, PageLink } from './SiteNavigation';

export default function useProjectViewer() {
  const [active, setActive] = useState(null);

  function openProject(event, project) {
    event.currentTarget.focus({ preventScroll: true });
    setActive(project);
  }

  const viewer = active && (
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
        {active.Visual ? (
          <active.Visual />
        ) : (
          <picture
            className="project-visual project-frame"
            data-portrait={active.screenshot.height > active.screenshot.width}
          >
            {active.mobileScreenshot && (
              <source media="(max-width: 570px)" {...active.mobileScreenshot} />
            )}
            <img {...active.screenshot} />
          </picture>
        )}
        <div className="project-story">
          {active.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {active.contribution && (
            <a href={active.contribution.url} target="_blank" rel="noopener noreferrer">
              {active.contribution.label} {externalArrow}
            </a>
          )}
        </div>
      </div>
    </ProjectViewer>
  );

  return { openProject, viewer };
}
