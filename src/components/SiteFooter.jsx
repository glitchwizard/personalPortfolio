import React from 'react';
import PropTypes from 'prop-types';
import { githubLink, PageLink } from './SiteNavigation';

export default function SiteFooter({ children, notes }) {
  return (
    <footer className="gw-bottom">
      {children ? (
        <React.Fragment>
          <PageLink href="#top">← Home</PageLink>
          {children}
        </React.Fragment>
      ) : (
        <React.Fragment>
          <span className="gw-mono">Charley McGowan · glitchwizard.dev</span>
          {githubLink}
          <PageLink href="#top">Back to top ↑</PageLink>
        </React.Fragment>
      )}
      {notes}
    </footer>
  );
}

SiteFooter.propTypes = {
  children: PropTypes.node,
  notes: PropTypes.node,
};
