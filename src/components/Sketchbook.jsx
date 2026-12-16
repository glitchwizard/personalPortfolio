import React, { useEffect, useRef, useState } from 'react';
import orbits from '../assets/studio/sketchbook/orbits.webp';
import orbitsSmall from '../assets/studio/sketchbook/orbits-small.webp';
import portraits from '../assets/studio/sketchbook/portraits.webp';
import portraitsSmall from '../assets/studio/sketchbook/portraits-small.webp';
import brushwork from '../assets/studio/sketchbook/brushwork.webp';
import brushworkSmall from '../assets/studio/sketchbook/brushwork-small.webp';
import tree from '../assets/studio/sketchbook/tree.webp';
import treeSmall from '../assets/studio/sketchbook/tree-small.webp';
import compass from '../assets/studio/sketchbook/compass.webp';
import compassSmall from '../assets/studio/sketchbook/compass-small.webp';
import crescent from '../assets/studio/sketchbook/crescent.webp';
import crescentSmall from '../assets/studio/sketchbook/crescent-small.webp';
import forgiveness from '../assets/studio/sketchbook/forgiveness.webp';
import forgivenessSmall from '../assets/studio/sketchbook/forgiveness-small.webp';
import alchemy from '../assets/studio/sketchbook/alchemy.webp';
import alchemySmall from '../assets/studio/sketchbook/alchemy-small.webp';
import waves from '../assets/studio/sketchbook/waves.webp';
import wavesSmall from '../assets/studio/sketchbook/waves-small.webp';
import './Sketchbook.css';

const pages = [
  {
    src: orbits,
    thumb: orbitsSmall,
    alt: 'A seated figure above interlocking rings of black ink, blue, orange and gold.',
  },
  {
    src: portraits,
    thumb: portraitsSmall,
    alt: 'Two ink portraits with a circular diagram of handwritten symbols.',
  },
  {
    src: brushwork,
    thumb: brushworkSmall,
    alt: 'Curved black brushstrokes, dots and fine straight lines framed by corner marks.',
  },
  {
    src: tree,
    thumb: treeSmall,
    alt: 'A branching tree with exposed roots, triangles and symbols along the border.',
  },
  {
    src: compass,
    thumb: compassSmall,
    alt: 'An eight-pointed compass and four crescents outlined in small ink dots.',
  },
  {
    src: crescent,
    thumb: crescentSmall,
    alt: 'A patterned crescent above a broken ring, flanked by a moon, butterfly and star.',
  },
  {
    src: forgiveness,
    thumb: forgivenessSmall,
    alt: 'A red and yellow figure beside ink studies and handwritten notes on fear and forgiveness.',
  },
  {
    src: alchemy,
    thumb: alchemySmall,
    alt: 'A circle, square and triangle around the word “Void” below notes on alchemy.',
  },
  {
    src: waves,
    thumb: wavesSmall,
    alt: 'Handwritten verse bordered by a curling vine and fine ink hatching.',
  },
];

const fan = [brushworkSmall, treeSmall, portraitsSmall, forgivenessSmall, orbitsSmall];
const pageNumber = (value) => String(value).padStart(2, '0');

export default function Sketchbook() {
  const book = useRef(null);
  const dialog = useRef(null);
  const touch = useRef(null);
  const [index, setIndex] = useState(null);
  const page = pages[index];

  // On a direct visit the browser can look for the fragment before React mounts.
  useEffect(() => {
    if (window.location.hash === '#Sketchbook') {
      book.current.scrollIntoView({ behavior: 'instant', block: 'center' });
    }
  }, []);

  function openGallery() {
    setIndex(0);
    dialog.current.showModal();
  }

  function step(delta) {
    setIndex((current) => (current + delta + pages.length) % pages.length);
  }

  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  function startSwipe({ touches }) {
    const zoomed = window.visualViewport && window.visualViewport.scale > 1;
    touch.current = touches.length === 1 && !zoomed ? touches[0] : null;
  }

  function endSwipe({ changedTouches }) {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = changedTouches[0].clientX - start.clientX;
    const dy = changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  }

  return (
    <article className="gw-book" id="Sketchbook" ref={book}>
      <div className="book-fan" aria-hidden="true">
        {fan.map((src) => (
          <img key={src} loading="lazy" src={src} alt="" />
        ))}
      </div>
      <div className="book-heading">
        <h3>Hand-drawn art</h3>
        <button type="button" className="book-open" aria-haspopup="dialog" onClick={openGallery}>
          Open gallery
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 4h5v5M20 4l-6.5 6.5M9 20H4v-5M4 20l6.5-6.5" />
          </svg>
        </button>
      </div>
      <p className="desc">{pages.length} pages from my sketchbook</p>

      <dialog
        className="book-viewer"
        ref={dialog}
        aria-labelledby="book-title"
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
      >
        <div className="book-bar">
          <h3 id="book-title">
            <svg className="gw-slashes" viewBox="0 0 23 21" aria-hidden="true">
              <path fill="currentColor" d="M8 1h5L5 20H0zm10 0h5l-8 19h-5z" />
            </svg>
            Sketchbook
          </h3>
          <span className="gw-mono book-count" role="status" aria-atomic="true">
            <b>{pageNumber(index + 1)}</b> / {pageNumber(pages.length)}
          </span>
          <button
            type="button"
            className="book-control book-close"
            aria-label="Close gallery"
            onClick={() => dialog.current.close()}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M5 19L19 5" />
            </svg>
          </button>
        </div>
        {page && (
          <React.Fragment>
            <div className="book-stage">
              <button
                type="button"
                className="book-control"
                aria-label="Previous page"
                onClick={() => step(-1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 12H4m7-7-7 7 7 7" />
                </svg>
              </button>
              <img
                key={page.src}
                className="book-page"
                src={page.src}
                alt={page.alt}
                style={{ backgroundImage: `url(${page.thumb})` }}
                draggable="false"
                onTouchStart={startSwipe}
                onTouchEnd={endSwipe}
              />
              <button
                type="button"
                className="book-control"
                aria-label="Next page"
                onClick={() => step(1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 12H20m-7-7 7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="book-strip" role="group" aria-label="Sketchbook pages">
              {pages.map(({ thumb, alt }, i) => (
                <button
                  key={thumb}
                  type="button"
                  aria-label={`Page ${i + 1}. ${alt}`}
                  aria-current={i === index ? 'page' : undefined}
                  onClick={() => setIndex(i)}
                >
                  <img src={thumb} alt="" />
                </button>
              ))}
            </div>
          </React.Fragment>
        )}
      </dialog>
    </article>
  );
}
