import React, { useRef, useState } from 'react';
import demo from '../assets/studio/vectorcraft/parametric-paths.mp4';
import demoCaptions from '../assets/studio/vectorcraft/parametric-paths.en.vtt';
import wordmark from '../assets/studio/vectorcraft/definitions.png';
import tutorial from '../assets/studio/vectorcraft/parametric-design.mp4';
import tutorialCaptions from '../assets/studio/vectorcraft/parametric-design.en.vtt';
import tutorialPoster from '../assets/studio/vectorcraft/parametric-design.webp';
import chapters from '../assets/studio/vectorcraft/chapters.json';

const videos = [
  {
    label: 'Quick demo',
    title: 'Parametric paths',
    duration: '3:54',
    src: demo,
    poster: wordmark,
    captions: demoCaptions,
    chapters: chapters.demo,
  },
  {
    label: 'Full tutorial',
    title: 'Parametric design in VectorCraft',
    duration: '13:56',
    src: tutorial,
    poster: tutorialPoster,
    captions: tutorialCaptions,
    chapters: chapters.tutorial,
  },
];

function timestamp(seconds) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
}

export default function VectorCraftVideos() {
  const [video, setVideo] = useState(videos[0]);
  const player = useRef(null);
  const wordmarkStart = video.chapters['Glitchwizard wordmark'];
  const entries = Object.entries(video.chapters);

  function playChapter(seconds) {
    const clip = player.current;
    clip.currentTime = seconds;
    // A mobile browser may require a second tap on its native play button.
    clip.play().catch((error) => {
      if (error.name === 'NotAllowedError') clip.focus();
    });
  }

  return (
    <div className="project-visual project-demo">
      <div className="project-frame">
        <video
          ref={player}
          controls
          playsInline
          preload="none"
          aria-label={video.title}
          poster={video.poster}
          src={video.src}
          width="1600"
          height="900"
        >
          <track kind="captions" srcLang="en" label="English" src={video.captions} />
        </video>
      </div>
      <div className="demo-switch" role="group" aria-label="VectorCraft videos">
        {videos.map((option) => (
          <button
            type="button"
            key={option.src}
            aria-pressed={video === option}
            onClick={() => setVideo(option)}
          >
            {option.label}
            <span className="gw-mono">{option.duration}</span>
          </button>
        ))}
      </div>
      <div className="demo-jumps">
        <label>
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
            <path d="M1 4h2m3 0h13M1 10h2m3 0h13M1 16h2m3 0h13" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <select
            value=""
            aria-label="Jump to a chapter"
            onChange={(event) => playChapter(Number(event.target.value))}
          >
            <option value="" disabled>{entries.length} chapters</option>
            {entries.map(([name, start]) => (
              <option value={start} key={name}>{timestamp(start)} · {name}</option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => playChapter(wordmarkStart)}>
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <path d="M2 1l9 5-9 5z" fill="currentColor" />
          </svg>
          Wordmark <span className="gw-mono">{timestamp(wordmarkStart)}</span>
        </button>
      </div>
    </div>
  );
}
