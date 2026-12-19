import React from 'react';
import PropTypes from 'prop-types';

export const expandIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="M15 4h5v5M20 4l-6.5 6.5M9 20H4v-5M4 20l6.5-6.5" stroke="currentColor" strokeWidth="2" fill="none" />
  </svg>
);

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

export function PageLink({ preserveScroll, ...props }) {
  function leaveViewer(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const viewer = event.currentTarget.closest('dialog');
    if (!viewer) return;

    // The page stays in place behind the dialog. Following #top would move it.
    if (preserveScroll) event.preventDefault();
    viewer.close();
  }

  return <a {...props} onClick={leaveViewer} />;
}

PageLink.propTypes = {
  preserveScroll: PropTypes.bool,
};
