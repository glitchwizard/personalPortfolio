import React from 'react';
import ContactForm from './ContactForm';
import { expandIcon } from './SiteNavigation';
import useProjectViewer from './useProjectViewer';
import { projects } from './work';
import './Development.css';

const examples = projects.filter(({ name }) => name === 'PandaPets' || name === 'Solid Slate');

export default function Development() {
  const { openProject, viewer } = useProjectViewer();

  return (
    <section className="gw-development" id="Development" aria-labelledby="development-heading">
      <header className="gw-development-heading">
        <h2 id="development-heading">Glitchwizard <span>Development</span></h2>
        <ContactForm />
      </header>
      <div className="gw-services">
        <div className="gw-service">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <rect x="2" y="5" width="28" height="22" rx="2" />
            <path d="M2 12h28M7 8.5h.1m3.9 0h.1M8 17h9M8 21h15" />
          </svg>
          <div>
            <h3>Web enablement</h3>
            <p className="desc">
              I’ll set up your site on Squarespace, Wix, or WordPress and show you how to make
              changes yourself.
            </p>
          </div>
        </div>
        <div className="gw-service">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M3 4h19v14H9l-6 5V4Zm23 7h3v17l-6-5H13v-2M8 9h9m-9 4h5" />
          </svg>
          <div>
            <h3>Mentoring &amp; consulting</h3>
            <p className="desc">
              Building it yourself? We can talk through which tools to use, look at your code,
              or work through a problem together.
            </p>
          </div>
        </div>
        <div className="gw-service">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="m9 9-7 7 7 7m14-14 7 7-7 7M19 5l-6 22" />
          </svg>
          <div>
            <h3>Custom web apps</h3>
            <p className="desc">
              I can design and build a whole app around how you work, from the database to the
              screens you use every day.
            </p>
            <div className="gw-examples">
              {examples.map((project) => (
                <button
                  key={project.name}
                  type="button"
                  aria-haspopup="dialog"
                  onClick={(event) => openProject(event, project)}
                >
                  {project.name} {expandIcon}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      {viewer}
    </section>
  );
}
