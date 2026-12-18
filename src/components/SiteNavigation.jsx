import React from 'react';

export const externalArrow = (
  <svg className="ext" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4 16 16 4M4.5 4H16v11.5" stroke="currentColor" strokeWidth="1.65" fill="none" />
  </svg>
);

export const githubLink = (
  <a
    className="gw-github"
    href="https://github.com/glitchwizard"
    target="_blank"
    rel="noopener noreferrer"
  >
    GitHub {externalArrow}
  </a>
);

// Let the browser follow the fragment once the rest of the page is no longer inert.
export function PageLink(props) {
  function leaveViewer(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const viewer = event.currentTarget.closest('dialog');
    if (viewer) viewer.close();
  }

  return <a {...props} onClick={leaveViewer} />;
}
