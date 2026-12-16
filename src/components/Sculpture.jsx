import React, { useEffect, useRef, useState } from 'react';
import drawOrb from './drawOrb';

export default function Sculpture() {
  const canvas = useRef(null);
  const angle = useRef(0.59);
  const [motion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)'));
  const [playing, setPlaying] = useState(!motion.matches);

  useEffect(() => {
    function pauseIfReduced() {
      if (motion.matches) setPlaying(false);
    }
    motion.addEventListener('change', pauseIfReduced);
    return () => motion.removeEventListener('change', pauseIfReduced);
  }, [motion]);

  useEffect(() => {
    const orb = canvas.current;
    let previous = 0;
    let frame;
    let visible = false;

    function resize() {
      const scale = Math.min(2.5, Math.max(1.5, window.devicePixelRatio || 1));
      const width = Math.round(orb.clientWidth * scale);
      const height = Math.round(orb.clientHeight * scale);
      if (!width || !height) return;
      if (orb.width !== width) orb.width = width;
      if (orb.height !== height) orb.height = height;
      drawOrb(orb, angle.current);
    }

    function tick(time) {
      if (previous) angle.current += Math.min(48, time - previous) * 0.00024;
      previous = time;
      drawOrb(orb, angle.current);
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (playing && visible && !document.hidden) frame = requestAnimationFrame(tick);
    }

    const size = new window.ResizeObserver(resize);
    const visibility = new window.IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    size.observe(orb);
    visibility.observe(orb);
    document.addEventListener('visibilitychange', sync);
    return () => {
      size.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', sync);
      cancelAnimationFrame(frame);
    };
  }, [playing]);

  return (
    <div className="gw-stage">
      <canvas
        ref={canvas}
        className="gw-orb"
        role="img"
        aria-label="A sphere of glowing green dots encircled by three orbits"
      />
      <button
        type="button"
        className="gw-motion"
        onClick={() => setPlaying((current) => !current)}
        aria-label={playing ? 'Pause animation' : 'Play animation'}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={playing ? 'M3 2h3.5v12H3zm6.5 0H13v12H9.5z' : 'M4 2l10 6-10 6z'} />
        </svg>
      </button>
    </div>
  );
}
