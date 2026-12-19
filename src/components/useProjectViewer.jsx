import React, { useState } from 'react';
import ProjectViewer from './ProjectViewer';
import { PageLink } from './SiteNavigation';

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
  );

  return { openProject, viewer };
}
