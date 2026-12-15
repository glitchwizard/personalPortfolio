import React, { useEffect, useRef, useState } from 'react';
import drawOrb from './drawOrb';

export default function Sculpture() {
  const canvas = useRef(null);
  const angle = useRef(0.59);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function syncPreference() {
      setReduced(motion.matches);
      if (motion.matches) setPlaying(false);
    }
    syncPreference();
    motion.addEventListener('change', syncPreference);
    return () => motion.removeEventListener('change', syncPreference);
  }, []);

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
      if (playing && visible && !document.hidden && !reduced) frame = requestAnimationFrame(tick);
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
  }, [playing, reduced]);

  function toggle() {
    if (reduced) {
      angle.current += 0.64;
      drawOrb(canvas.current, angle.current);
    } else {
      setPlaying((current) => !current);
    }
  }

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
        onClick={toggle}
        aria-pressed={reduced ? undefined : playing}
      >
        <span className="gw-indicator" aria-hidden="true" />
        {reduced ? 'Rotate sculpture' : playing ? 'Pause animation' : 'Animate sculpture'}
      </button>
    </div>
  );
}
