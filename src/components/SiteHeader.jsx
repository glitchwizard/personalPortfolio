import React from 'react';
import PropTypes from 'prop-types';
import { githubLink, PageLink } from './SiteNavigation';

export default function SiteHeader({ closeLabel }) {
  return (
    <header className="gw-top" id={closeLabel ? undefined : 'top'}>
      <PageLink className="gw-brand" href="#top" aria-label="Glitchwizard home" preserveScroll>
        <svg className="gw-slashes" viewBox="0 0 23 21" aria-hidden="true">
          <path fill="currentColor" d="M8 1h5L5 20H0zm10 0h5l-8 19h-5z" />
        </svg>
        <span data-copy="glitchwizard" className="gw-echo">
          glitchwizard
        </span>
      </PageLink>
      <nav aria-label="Portfolio">
        <PageLink href="#top" className="gw-home">Home</PageLink>
        <PageLink href="#Portfolio">Work</PageLink>
        <PageLink href="#About">About</PageLink>
        {githubLink}
      </nav>
      {closeLabel && (
        <button
          type="button"
          className="gw-close"
          aria-label={closeLabel}
          onClick={(event) => event.currentTarget.closest('dialog').close()}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M5 5l14 14M5 19L19 5" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      )}
    </header>
  );
}

SiteHeader.propTypes = {
  closeLabel: PropTypes.string,
};
