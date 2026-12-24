import React from "react";
import "./JhyaFrame.css";

/* Ankhi jhyal, the black carved window of Newar houses, around a panel. The
   frame itself is jhya-frame.svg, applied by the `jhya` class; <Beams> adds the
   stepped cornice, the sill and the ears that reach past it, and the round
   lattice eye. With `toran`, a gilded arch stands on the cornice; under it a
   letter rests on a lotus. Decoration only: it never takes clicks. */

const WOOD = "#4a1c1c";
const DARK = "#24090e";
const GOLD = "#c98316";
const LIGHT = "#f0b43c";

const range = (count) => Array.from({ length: count }, (_, i) => i);
const f = (value) => +value.toFixed(1);

// Lattice crossings that fall inside the eye
const EYE_GRID = [-12, -6, 0, 6, 12];
const EYE_DOTS = EYE_GRID.flatMap((x) =>
  EYE_GRID.filter((y) => Math.hypot(x, y) < 15).map((y) => [x, y]),
);

// The round lattice the window is named after
const Eye = () => (
  <svg className="jhya-eye" viewBox="-24 -24 48 48">
    <circle r="23" fill="var(--jhya-wood, #14181c)" stroke="var(--jhya-edge, #4b565f)" />
    <circle r="19.5" fill="none" stroke="var(--jhya-bead, #6f7c86)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0 4.08" />
    <circle r="16.5" fill="var(--jhya-lattice, #39434b)" />
    <path d="M-12 -11V11M-6 -15V15M0 -16V16M6 -15V15M12 -11V11M-11 -12H11M-15 -6H15M-16 0H16M-15 6H15M-11 12H11" stroke="var(--jhya-wood, #14181c)" strokeWidth="1.6" />
    {EYE_DOTS.map(([x, y]) => (
      <circle key={`${x},${y}`} cx={x} cy={y} r="1.5" fill="#fff" />
    ))}
  </svg>
);

export const Beams = () => (
  <div className="absolute inset-0 pointer-events-none" aria-hidden>
    {["tl", "tr", "bl", "br"].map((corner) => (
      <span key={corner} className={`jhya-ear jhya-ear-${corner}`} />
    ))}
    <div className="jhya-lintel">
      <span className="jhya-teeth" />
      <span className="jhya-panels" />
      <span className="jhya-leaves" />
    </div>
    <Eye />
    <div className="jhya-sill">
      <span className="jhya-leaves" />
      <span className="jhya-foot" />
    </div>
  </div>
);

// Points on the arch, from the left foot (0) over the top to the right (1)
const onArch = (t, r) => {
  const a = Math.PI * (1 - t);
  return [f(Math.cos(a) * r), f(-Math.sin(a) * r)];
};
const FLAMES = range(23).map((i) => {
  const t = (i + 0.5) / 23;
  const [x, y] = onArch(t, 142);
  return `translate(${x} ${y}) rotate(${f(t * 180 - 90)})`;
});
const PEARLS = range(29).map((i) => onArch((i + 0.5) / 29, 121));

// Makara: the water creature that ends each side of a toran
const Makara = () => (
  <>
    <path
      d="M-128 0H-206Q-232 -8 -222 -32Q-212 -50 -194 -40Q-184 -30 -196 -23Q-200 -34 -209 -28Q-214 -18 -198 -15Q-176 -14 -172 -36Q-166 -62 -138 -56Q-124 -50 -128 -30Z"
      fill={LIGHT}
      stroke="#6b3a10"
      strokeWidth="2"
    />
    <circle cx="-150" cy="-36" r="5" fill="#fff6df" stroke="#6b3a10" strokeWidth="1.5" />
    <circle cx="-151" cy="-36" r="2.2" fill={DARK} />
    <path d="M-176 -8Q-160 -14 -140 -8M-168 -20L-163 -13L-158 -21L-153 -14" stroke="#6b3a10" strokeWidth="2" fill="none" />
  </>
);

const Toran = () => (
  <svg className="jhya-toran" viewBox="-240 -190 480 190">
    <defs>
      <radialGradient id="toran-light" cx="0" cy="-40" r="120" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#ffb648" stopOpacity="0.75" />
        <stop offset="1" stopColor="#7a1f2b" stopOpacity="0" />
      </radialGradient>
    </defs>

    {FLAMES.map((place) => (
      <path key={place} transform={place} d="M-10 5Q-12 -10 1 -22Q-1 -12 8 -8Q13 0 9 5Z" fill={LIGHT} stroke="#6b3a10" strokeWidth="1.4" />
    ))}
    <path d="M-140 0A140 140 0 0 1 140 0Z" fill={GOLD} stroke="#6b3a10" strokeWidth="2" />
    <path d="M-130 0A130 130 0 0 1 130 0Z" fill={WOOD} />
    {PEARLS.map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="3.4" fill="#fff1cf" />
    ))}
    <path d="M-110 0A110 110 0 0 1 110 0Z" fill={DARK} stroke={GOLD} strokeWidth="3" />
    <path d="M-108 0A108 108 0 0 1 108 0Z" fill="url(#toran-light)" />

    <Makara />
    <g transform="scale(-1 1)"><Makara /></g>

    {/* Chhepu, the guardian face at the top */}
    <g transform="translate(0 -146)">
      <path d="M-30 6Q-40 -18 -24 -26L-18 -38L-8 -28L0 -44L8 -28L18 -38L24 -26Q40 -18 30 6Q18 20 0 20Q-18 20 -30 6Z" fill={LIGHT} stroke="#6b3a10" strokeWidth="2" />
      <path d="M-20 -14Q-12 -21 -5 -13M20 -14Q12 -21 5 -13" stroke="#6b3a10" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="-11" cy="-7" r="5" fill="#fff6df" /><circle cx="11" cy="-7" r="5" fill="#fff6df" />
      <circle cx="-10" cy="-6" r="2.3" fill={DARK} /><circle cx="10" cy="-6" r="2.3" fill={DARK} />
      <path d="M-18 5Q0 0 18 5Q12 16 0 16Q-12 16 -18 5Z" fill="#9c1f3a" stroke="#6b3a10" strokeWidth="1.4" />
      <path d="M-13 4L-10 11L-7 3.5M7 3.5L10 11L13 4" fill="#fff6df" />
    </g>

    {/* A letter on a lotus */}
    <g className="jhya-letter">
      <path d="M-40 -84H40V-32H-40Z" fill="#fff4dc" stroke={GOLD} strokeWidth="2" />
      <path d="M-40 -32L-8 -60M40 -32L8 -60" stroke={GOLD} strokeWidth="1.6" />
      <path d="M-40 -84L0 -52L40 -84Z" fill="#ffe3ad" stroke={GOLD} strokeWidth="2" strokeLinejoin="round" />
      <circle cy="-55" r="9" fill="#d9305f" />
      <path d="M-4 -55L0 -60L4 -55L0 -50Z" fill="#ffe3ad" />
    </g>
    {[-62, 62, -34, 34, 0].map((lean) => (
      <path key={lean} transform={`rotate(${lean} 0 0)`} d="M-15 -2Q-18 -24 0 -42Q18 -24 15 -2Z" fill={Math.abs(lean) > 40 ? "#a8264c" : "#e2557d"} stroke="#ffc9d6" strokeWidth="1.4" />
    ))}
  </svg>
);

const Lamp = ({ side }) => (
  <svg className={`jhya-lamp jhya-lamp-${side}`} viewBox="-26 -70 52 70">
    <circle cy="-46" r="24" fill="#ffb52e" opacity="0.2" />
    <path d="M-14 0H14L9 -6H4L5 -14Q18 -18 16 -30H-16Q-18 -18 -5 -14L-4 -6H-9Z" fill={GOLD} stroke="#6b3a10" strokeWidth="1.5" />
    <path d="M-18 -31H18L14 -26H-14Z" fill={LIGHT} />
    <path className="jhya-flame" d="M0 -60C9 -46 8 -33 0 -33C-8 -33 -9 -46 0 -60Z" fill="#ffd98a" />
  </svg>
);

const JhyaFrame = ({ toran = false, className = "", children }) => (
  <div className={`jhya ${className}`}>
    {children}
    <Beams />
    {toran && (
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <Toran />
        <Lamp side="left" />
        <Lamp side="right" />
      </div>
    )}
  </div>
);

export default JhyaFrame;
