import React from 'react';
import Sculpture from './Sculpture';
import { projects, records } from './work';
import vinyl from '../assets/studio/vinyl.webp';
import mechanism from '../assets/studio/mechanism.webp';
import performance from '../assets/studio/circus-mc.jpg';
import sketch from '../assets/studio/sketch.webp';
import './Studio.css';

const externalArrow = (
  <svg className="ext" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4 16 16 4M4.5 4H16v11.5" stroke="currentColor" strokeWidth="1.65" fill="none" />
  </svg>
);

const githubLink = (
  <a
    className="gw-github"
    href="https://github.com/glitchwizard"
    target="_blank"
    rel="noopener noreferrer"
  >
    GitHub {externalArrow}
  </a>
);

export default function App() {
  return (
    <div className="studio">
      <header className="gw-top" id="top">
        <div className="gw-brand">
          <svg className="gw-slashes" viewBox="0 0 23 21" aria-hidden="true">
            <path fill="currentColor" d="M8 1h5L5 20H0zm10 0h5l-8 19h-5z" />
          </svg>
          <span data-copy="glitchwizard" className="gw-echo">
            glitchwizard
          </span>
        </div>
        <nav aria-label="Portfolio">
          <a href="#Portfolio">Work</a>
          <a href="#About">About</a>
          {githubLink}
        </nav>
      </header>
      <main>
        <div className="gw-hero">
          <div className="gw-intro">
            <p className="gw-mono">Charley McGowan · Portland, Oregon</p>
            <h1>
              Ideas into
              <br />
              <em className="gw-echo" data-copy="real things.">
                real things.
              </em>
            </h1>
            <p className="gw-lede">
              I build software, play drums, and design things that move. Lately I’ve been writing code
              that follows the music.
            </p>
            <a className="gw-cta" href="#Portfolio">
              Explore the work
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 2v15M3 10l7 7 7-7" stroke="currentColor" strokeWidth="1.8" fill="none" />
              </svg>
            </a>
          </div>
          <Sculpture />
        </div>
        <div className="gw-mono gw-line">
          <span>Software</span>
          <i />
          <span>Engineering</span>
          <i />
          <span>
            Music <span className="gw-wide">&amp; performance</span>
          </span>
          <i />
          <span>Art</span>
        </div>
        <section className="gw-work" id="Portfolio" aria-labelledby="work-heading">
          <div className="section-heading">
            <h2 id="work-heading">Selected work</h2>
            <span className="gw-mono">2023 — 2026</span>
          </div>
          <div className="gw-grid">
            {projects.map((project) => (
              <article key={project.name}>
                <figure className="cover">
                  <img loading="lazy" src={project.image} alt="" width="960" height="624" />
                </figure>
                <div className="gw-meta gw-mono">
                  <span>{project.field}</span>
                  <span>{project.years}</span>
                </div>
                <h3>{project.name}</h3>
                <p className="desc">{project.description}</p>
              </article>
            ))}
          </div>
          <section className="gw-band" aria-labelledby="music">
            <figure className="print">
              <img loading="lazy" src={vinyl} alt="" />
            </figure>
            <div>
              <div className="gw-mono">Music · 2011 — 2016</div>
              <h2 id="music" className="band-heading">
                Behind the drums
              </h2>
              <p className="desc">
                I played drums with pseudoboss and Blue Ember. Here are three records I worked on over
                the years.
              </p>
              {records.map((record) => (
                <a
                  key={record.url}
                  className="record-link"
                  href={record.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    <b>{record.title}</b>
                    <small>{record.artist}</small>
                  </span>
                  <span className="gw-mono">{record.year}</span>
                  {externalArrow}
                </a>
              ))}
            </div>
          </section>
          <div className="section-heading">
            <h2>Stage &amp; sketchbook</h2>
          </div>
          <article className="gw-machine">
            <figure className="print">
              <img loading="lazy" src={mechanism} alt="" />
            </figure>
            <div className="gw-mech-copy">
              <div className="gw-mono">Mechanical design · Shanghai Disney</div>
              <h3>Inside a 16-foot parade puppet</h3>
              <p className="desc">
                I designed the float chassis and the skeleton inside Marshmallow, the snow monster from{' '}
                <em>Frozen</em>. Then I worked with the fabrication team to get the joints moving
                smoothly.
              </p>
            </div>
          </article>
          <div className="gw-twins">
            <article>
              <figure className="cover gw-pl">
                <img
                  loading="lazy"
                  src={performance}
                  alt="Charley McGowan holding a microphone and cue sheets under the lights at SOAK 2026"
                  width="1440"
                  height="810"
                />
              </figure>
              <h3>Circus MC</h3>
              <p className="desc">SOAK 2026 · Video by Adam Williams</p>
            </article>
            <article>
              <figure className="cover gw-pl">
                <img loading="lazy" src={sketch} alt="" />
              </figure>
              <h3>Hand-drawn art</h3>
              <p className="desc">Drawings coming soon</p>
            </article>
          </div>
        </section>
        <section className="gw-about" id="About" aria-labelledby="about-heading">
          <h2 id="about-heading" className="gw-mono">
            About me
          </h2>
          <p>
            I’m Charley, an engineer, musician, and artist in Portland, Oregon.{' '}
            <strong>I’m happiest when I’m creating something.</strong>
          </p>
        </section>
      </main>
      <footer className="gw-bottom">
        <span className="gw-mono">Charley McGowan · glitchwizard.dev</span>
        {githubLink}
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
