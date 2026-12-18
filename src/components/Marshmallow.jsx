import React, { useRef, useState } from 'react';
import ParadePhotos from './ParadePhotos';
import PhotoNotes from './PhotoNotes';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { externalArrow } from './SiteNavigation';
import { archive, photos } from './paradeArchive';
import './Marshmallow.css';

export default function Marshmallow() {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);

  function openProject(event) {
    event.currentTarget.focus({ preventScroll: true });
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
    setOpen(true);
  }

  function closeProject() {
    // Unmount the player so it cannot keep playing behind the portfolio.
    setOpen(false);
  }

  return (
    <article className="gw-machine" aria-labelledby="marshmallow">
      <div className="machine-cover">
        <div className="machine-intro">
          <p className="gw-mono">Mechanical design · Shanghai Disneyland</p>
          <h3 id="marshmallow">Marshmallow</h3>
          <p className="gw-mono gw-dimension">16-foot parade puppet</p>
          <button
            className="machine-open"
            type="button"
            aria-label="View Marshmallow project"
            aria-haspopup="dialog"
            onClick={openProject}
          >
            View project
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M15 4h5v5M20 4l-6.5 6.5M9 20H4v-5M4 20l6.5-6.5" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </button>
        </div>
        <figure>
          <img
            loading="lazy"
            src={photos[1].src}
            alt="Marshmallow stretches his arms over the parade crowd."
            width="1024"
            height="768"
          />
          <a
            className="machine-note-link"
            href="#cover-photo-notes"
            aria-label="Cover photo source and license"
            title="Photo notes"
          />
        </figure>
      </div>

      <dialog ref={dialog} className="machine-project" onClose={closeProject} aria-label="Marshmallow">
        <SiteHeader closeLabel="Close project" />
        {open && (
          <div className="machine-pages">
            <div className="machine-build">
              <header>
                <p className="gw-mono">Shanghai Disneyland · Frozen</p>
                <h2>Marshmallow</h2>
                <p className="gw-mono gw-dimension">16-foot parade puppet</p>
              </header>
              <div className="machine-story">
                <p>
                  I was responsible for all mechanical design, and manufacturing specifications
                  for the internals of this project. I designed the float chassis, puppet
                  skeleton, and worked with the fab team to get the articulation smooth.
                </p>
                <p>
                  I designed and created all documentation and 3D CAD work in Autodesk Inventor.
                  The character Marshmallow was given to me by the client, and we used that as a
                  starting point to build the rest of the cart. They wanted it 16 feet high, so
                  after scaling it to the right size, we went to work.
                </p>
              </div>
              <ParadePhotos />
            </div>
            <div className="machine-media">
              <section>
                <div className="machine-video-heading">
                  <h3>On the parade route</h3>
                  <a href="https://www.youtube.com/watch?v=8IPPW_49P44" target="_blank" rel="noopener noreferrer">
                    Watch on YouTube {externalArrow}
                  </a>
                </div>
                {/* Original parade footage from DisneylandWorld Forever. */}
                <iframe
                  title="Shanghai Disneyland Full Parade Frozen 2016"
                  src="https://www.youtube-nocookie.com/embed/8IPPW_49P44"
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </section>
              <section>
                <h3>Photo archive</h3>
                <div className="machine-gallery">
                  {archive.map((photo) => (
                    <figure
                      className={photo.height > photo.width ? 'machine-shot portrait' : 'machine-shot'}
                      key={photo.src}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                      />
                      <figcaption>
                        <span>{photo.view}</span>
                        <a href={photo.source} target="_blank" rel="noopener noreferrer">
                          {photo.credit} {externalArrow}
                        </a>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}
        <SiteFooter notes={<PhotoNotes project />}>
          <span className="gw-mono">Mechanical design</span>
        </SiteFooter>
      </dialog>
    </article>
  );
}
