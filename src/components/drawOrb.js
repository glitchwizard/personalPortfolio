const TAU = 2 * Math.PI;
const { sin, cos } = Math;

// Use the same star positions and dot brightness on every frame.
function randomizer(start) {
  let a = start | 0;
  return () => {
    a = (Math.imul(1664525, a) + 1013904223) | 0;
    return (a >>> 0) / 4294967296;
  };
}

export default function drawOrb(orb, angle) {
  const c = orb.getContext('2d'),
    w = orb.width,
    h = orb.height;
  if (!c || !w || !h) return;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, w, h);
  const size = Math.min(w / 1.18, h) / 400;
  c.setTransform(size, 0, 0, size, w * 0.5, h * 0.5);
  const accent = '#c1fa5d';
  const glow = c.createRadialGradient(-12, -10, 0, 0, 0, 192);
  glow.addColorStop(0, accent + '10');
  glow.addColorStop(0.68, accent + '0e');
  glow.addColorStop(1, accent + '00');
  c.fillStyle = glow;
  c.fillRect(-205, -205, 410, 410);
  c.lineWidth = 0.75;
  c.strokeStyle = '#b1cd8f18';
  for (let i = -6; i <= 6; i++) {
    const t = i * 34,
      l = Math.sqrt(213 * 213 - t * t);
    c.beginPath();
    c.moveTo(t, -l * 0.85);
    c.lineTo(t, l * 0.85);
    c.moveTo(-l, t * 0.85);
    c.lineTo(l, t * 0.85);
    c.stroke();
  }
  for (const x of [-202, 202])
    for (const y of [-144, 144]) {
      c.strokeStyle = '#b6cd9270';
      c.beginPath();
      c.moveTo(x - 4, y);
      c.lineTo(x + 4, y);
      c.moveTo(x, y - 4);
      c.lineTo(x, y + 4);
      c.stroke();
    }
  const dot = (x, y, r) => {
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.fill();
  };
  const rnd = randomizer(19);
  c.fillStyle = accent;
  for (let i = 0; i < 250; i++) {
    const a = rnd() * TAU,
      r = 150 + 70 * rnd();
    c.globalAlpha = 0.06 + 0.35 * rnd();
    dot(cos(a) * r * 1.08, sin(a) * r * 0.82, 0.18 + rnd() * 0.75);
  }
  // Draw the back halves of the orbits first, so the dots pass in front.
  const ca = cos(angle),
    sa = sin(angle);
  c.strokeStyle = accent;
  const orbit = (idx, front) => {
    const rot = [-0.41, 0.45, -1.03][idx] + 0.08 * sin(angle + idx),
      rx = [232, 198, 196][idx],
      ry = [55, 84, 125][idx];
    c.save();
    c.rotate(rot);
    c.globalAlpha = front ? [0.88, 0.55, 0.4][idx] : 0.24;
    c.lineWidth = idx === 0 ? 1.05 : 0.7;
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, front ? 0 : Math.PI, front ? Math.PI : TAU);
    c.stroke();
    const p = [0.94, 3.3, 2.7][idx] + angle * 0.87;
    if (sin(p) > 0 === front) {
      c.globalAlpha = 0.17;
      dot(rx * cos(p), ry * sin(p), 8);
      c.globalAlpha = 1;
      dot(rx * cos(p), ry * sin(p), 3.1);
    }
    c.restore();
  };
  for (let i = 0; i < 3; i++) orbit(i, false);
  for (let j = 0; j < 46; j++) {
    const a = ((j + 0.5) * Math.PI) / 46,
      sy = cos(a),
      sr = sin(a),
      n = Math.floor(sr * 101) + 3;
    for (let i = 0; i < n; i++) {
      const t = (i * TAU) / n + 0.035 * j + 0.09 * sin(a * 5);
      let x = sr * cos(t),
        y = sy,
        z = sr * sin(t);
      const r = 1 + 0.051 * sin(4 * t + 6 * a + angle * 1.8) * sr + 0.024 * sin(5 * a - 7 * t) * sr;
      const X = x * ca - z * sa,
        Z = x * sa + z * ca;
      const Y = y * 0.88 - Z * 0.475,
        depth = y * 0.475 + Z * 0.88,
        k = (139 * r) / (1 - depth * 0.12);
      const u = (X * 0.917 + Y * 0.399) * k,
        v = (Y * 0.917 - X * 0.399) * k;
      const brightness = rnd();
      c.globalAlpha = depth < 0 ? 0.12 + 0.11 * (1 + depth) : 0.42 + 0.5 * depth;
      if (brightness > 0.982) {
        c.globalAlpha = 0.96;
        dot(u, v, 1.9);
      } else dot(u, v, depth < 0 ? 0.62 : 0.85 + depth * 0.74 + 0.19 * brightness);
    }
  }
  c.globalAlpha = 1;
  for (let i = 0; i < 3; i++) orbit(i, true);
}
