import React, { useRef, useState } from 'react';
import { photos } from './paradeArchive';

export default function ParadePhotos() {
  const [selected, setSelected] = useState(0);
  const [position, setPosition] = useState(null);
  const track = useRef(null);
  const drag = useRef(null);
  const progress = position === null ? selected : position;
  // The photos blend continuously, but the labels and range announce the nearer stop.
  const index = Math.round(progress);

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    const { left, width } = track.current.getBoundingClientRect();
    const grip = track.current.querySelector('.lever-grip').getBoundingClientRect();
    const onGrip = event.clientX >= grip.left && event.clientX <= grip.right &&
      event.clientY >= grip.top && event.clientY <= grip.bottom;
    // Keep the grab point fixed even when the range changes stops during a touch drag.
    const offset = onGrip ? event.clientX - (grip.left + grip.width / 2) : 0;
    drag.current = { id: event.pointerId, start: event.clientX, left, width, onGrip, offset };
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event) {
    const active = drag.current;
    if (!active || event.pointerId !== active.id) return;
    const delta = event.clientX - active.start;
    if (position === null && Math.abs(delta) < 4) return;
    const next = (event.clientX - active.left - active.offset) / active.width;
    setPosition(Math.max(0, Math.min(1, next)));
  }

  function cancelDrag() {
    drag.current = null;
    setPosition(null);
  }

  function finishDrag(event) {
    const active = drag.current;
    if (!active || event.pointerId !== active.id) return;
    if (position !== null) {
      setSelected(index);
    } else {
      const stop = Number(event.clientX >= active.left + active.width / 2);
      setSelected(active.onGrip ? 1 - selected : stop);
    }
    cancelDrag();
  }

  return (
    <figure
      className="project-visual parade-sequence"
      data-dragging={position !== null}
      style={{ '--parade-progress': progress }}
    >
      <div className="project-frame gw-parade" id="parade-photos">
        {photos.map((photo, i) => (
          <img
            key={photo.src}
            loading="lazy"
            src={photo.src}
            width="1024"
            height="768"
            alt={photo.alt}
            aria-hidden={i !== index}
          />
        ))}
        <a
          className="machine-note-link"
          href="#parade-photo-notes"
          aria-label="Parade photo sources and licenses"
          title="Photo notes"
        />
      </div>
      <div className="gw-lever">
        <input
          type="range"
          min="0"
          max="1"
          step="1"
          value={index}
          aria-label="Marshmallow parade photo"
          aria-controls="parade-photos"
          aria-valuetext={index ?
            'Photo 2 of 2, arms out, four seconds later' :
            'Photo 1 of 2, hand raised'}
          onChange={(event) => {
            if (!drag.current) setSelected(event.target.valueAsNumber);
          }}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={finishDrag}
          onPointerCancel={cancelDrag}
          onLostPointerCapture={cancelDrag}
        />
        <div className="lever-panel gw-mono" aria-hidden="true">
          {photos.map((photo, i) => (
            <span className="lever-stop" key={photo.label} data-active={i === index}>
              <span>{photo.label}</span>
              <span>{photo.time}</span>
            </span>
          ))}
          <div className="lever-track" ref={track}>
            <span className="lever-hint">Drag or tap</span>
            <span className="lever-grip">
              <svg viewBox="0 0 23 21" width="19" height="18">
                <path fill="currentColor" d="M8 1h5L5 20H0zm10 0h5L15 20h-5z" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </figure>
  );
}
