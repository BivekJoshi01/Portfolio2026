import React from "react";

/* The night of Kartik Naach: stars, moonlight, and a full moon rising behind
   Patan between curled clouds like those in Newar paubha paintings.
   Jatra.css moves it all with --m (-1 below the roofs, 0 overhead, 1 gone) and
   --night (0 sunset, 1 night). */

const f = (value) => +value.toFixed(1);

// Repeatable scatter, denser towards the top of the sky
const scatter = (seed) => Math.abs(Math.sin(seed * 127.1 + 11.7) * 43758.5453) % 1;
const stars = Array.from({ length: 90 }, (_, i) => ({
  x: f(scatter(i) * 100),
  y: f(scatter(i + 500) ** 1.25 * 60),
  r: [0.7, 1, 0.8, 1.5][i % 4],
}));

const Stars = ({ from, className = "" }) => (
  <svg className={`jatra-stars ${className}`}>
    {stars
      .filter((_, i) => i % 3 === from || (from === 0 && i % 3 === 2))
      .map(({ x, y, r }) => (
        <circle key={`${x} ${y}`} cx={`${x}%`} cy={`${y}%`} r={r} fill="#dfe9ff" />
      ))}
  </svg>
);

const curl = (cx, cy, r) => {
  const points = Array.from({ length: 34 }, (_, i) => {
    const angle = Math.PI * 0.8 + i * 0.33;
    const reach = r * (0.82 - i * 0.022);
    return `${f(cx + Math.cos(angle) * reach)} ${f(cy + Math.sin(angle) * reach)}`;
  });
  return `M${points.join("L")}`;
};

const LOBES = [
  [92, 66, 17],
  [128, 52, 25],
  [176, 40, 34],
  [228, 48, 28],
  [268, 62, 19],
];
const TAILS = "M4 82C50 78 70 60 120 62H250C300 60 330 78 396 80C330 92 90 94 4 82Z";

const Cloud = ({ className }) => (
  <svg className={`moon-cloud ${className}`} viewBox="0 0 400 96">
    {/* Outlines first, fills over them: only the outer edge stays visible */}
    <g fill="none" stroke="#a9c0ea" strokeWidth="3">
      {LOBES.map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} />
      ))}
      <path d={TAILS} />
    </g>
    <g fill="#17233f">
      {LOBES.map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} />
      ))}
      <path d={TAILS} />
    </g>
    <path
      d={LOBES.map((lobe) => curl(...lobe)).join("")}
      fill="none"
      stroke="#7f9acb"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const MARIA =
  "M52 58C60 40 84 34 98 44C110 52 104 68 92 72C96 86 78 96 64 88C48 84 44 72 52 58Z" +
  "M112 46C122 38 138 44 140 56C142 68 126 74 116 68C106 64 104 52 112 46Z" +
  "M120 82C134 76 152 84 152 98C152 112 134 118 124 110C114 104 110 88 120 82Z" +
  "M54 108C66 100 86 106 90 120C94 136 78 148 64 140C50 134 44 116 54 108Z" +
  "M154 66C162 64 168 74 164 82C158 88 148 80 154 66Z";

const CRATERS = [
  [104, 158, 8],
  [134, 138, 5],
  [44, 92, 4],
  [96, 96, 4],
  [122, 28, 4],
  [74, 160, 4],
  [158, 120, 5],
];

const Moon = () => (
  <svg className="moon-disc" viewBox="0 0 200 200">
    <defs>
      <radialGradient id="moon-face" cx="42%" cy="38%" r="62%">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.6" stopColor="#e9effb" />
        <stop offset="1" stopColor="#b3c3e2" />
      </radialGradient>
    </defs>
    <circle cx="100" cy="100" r="100" fill="url(#moon-face)" />
    <path d={MARIA} fill="#9fb0d2" opacity="0.5" />
    {CRATERS.map(([x, y, r]) => (
      <g key={x}>
        <circle cx={x} cy={y} r={r} fill="#a9b9d8" opacity="0.65" />
        <circle cx={x + 1} cy={y + 1} r={r * 0.65} fill="#f6f9ff" opacity="0.8" />
      </g>
    ))}
  </svg>
);

const Moonrise = () => (
  <>
    <Stars from={0} />
    <Stars from={1} className="jatra-stars-twinkle" />
    <div className="jatra-moonlight" />
    <div className="jatra-moon">
      <Moon />
      <div className="moon-amber" />
      <Cloud className="moon-cloud-low" />
      <Cloud className="moon-cloud-high" />
    </div>
  </>
);

export default Moonrise;
