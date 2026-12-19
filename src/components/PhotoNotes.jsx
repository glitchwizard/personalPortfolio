import React from 'react';
import PropTypes from 'prop-types';
import { photos, streetPhoto } from './paradeArchive';

export default function PhotoNotes({ project }) {
  return (
    <aside
      className="photo-notes"
      id={project ? 'parade-photo-notes' : 'cover-photo-notes'}
      tabIndex={-1}
      aria-label="Photo notes"
    >
      <span className="gw-mono">Photo notes</span>
      <div>
        <p>
          {project ? (
            <React.Fragment>
              “Frozen Section” · Joel ·{' '}
              {photos.map((photo, index) => (
                <React.Fragment key={photo.source}>
                  {index > 0 && ' / '}
                  <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.label}</a>
                </React.Fragment>
              ))}
            </React.Fragment>
          ) : (
            <React.Fragment>
              Marshmallow ·{' '}
              <a href={photos[1].source} target="_blank" rel="noopener noreferrer">“Frozen Section”</a>
              {' · Joel'}
            </React.Fragment>
          )}
          {' · '}
          <a href="https://creativecommons.org/licenses/by-nd/2.0/" rel="license noopener noreferrer" target="_blank">
            CC BY-ND 2.0
          </a>
        </p>
        {project && (
          <p>
            {streetPhoto.view} ·{' '}
            <a href={streetPhoto.source} target="_blank" rel="noopener noreferrer">“Untitled”</a>
            {' · '}{streetPhoto.credit}{' · '}
            <a href="https://creativecommons.org/licenses/by-nc/2.0/" rel="license noopener noreferrer" target="_blank">
              CC BY-NC 2.0
            </a>
          </p>
        )}
      </div>
    </aside>
  );
}

PhotoNotes.propTypes = {
  project: PropTypes.bool,
};
