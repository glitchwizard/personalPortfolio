import React, { useLayoutEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import './ProjectViewer.css';

export default function ProjectViewer({ name, className = '', onClose, children, footer, notes }) {
  const dialog = useRef(null);

  useLayoutEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  return (
    <dialog ref={dialog} className={`project-viewer ${className}`} onClose={onClose} aria-label={name}>
      <SiteHeader closeLabel="Close project" />
      <div className="project-pages">{children}</div>
      <SiteFooter notes={notes}>{footer}</SiteFooter>
    </dialog>
  );
}

ProjectViewer.propTypes = {
  name: PropTypes.string.isRequired,
  className: PropTypes.string,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
  footer: PropTypes.node.isRequired,
  notes: PropTypes.node,
};
