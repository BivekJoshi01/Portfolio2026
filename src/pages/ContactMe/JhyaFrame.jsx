import React from "react";
import "./JhyaFrame.css";

/* Ankhi jhyal, the carved lattice window of Newar houses, around a panel. The
   lattice border itself is jhya-frame.svg, applied by the `jhya` class; <Beams>
   adds the lintel and sill that reach past it. With `toran`, a gilded arch stands on the lintel; under it a letter
   rests on a lotus. Decoration only: it never takes clicks. */

const WOOD = "#4a1c1c";
const DARK = "#24090e";
const GOLD = "#c98316";
const LIGHT = "#f0b43c";

const range = (count) => Array.from({ length: count }, (_, i) => i);
const f = (value) => +value.toFixed(1);

// Curved wing beside the jamb, drawn for the top left corner
const Wing = ({ corner }) => (
  <svg className={`jhya-wing jhya-wing-${corner}`} viewBox="0 0 16 84">
    <path d="M0 0H16V84Q15 66 9 56Q3 48 7 38Q11 30 5 24Q0 18 0 0Z" fill="#1b1614" stroke="#54473d" />
    <path d="M12.5 4V62M4 8Q5 18 9 22Q13 30 10.5 40Q8 48 12 55" stroke="#4a3e35" strokeWidth="1.2" fill="none" />
    <circle cx="8" cy="10" r="2.4" fill="#b58a50" />
  </svg>
);

// Plain black beam, stepped like the real ones
const Beam = ({ place }) => (
  <svg className={`jhya-beam jhya-${place}`} height="24">
    <rect width="100%" height="24" fill="#1b1614" />
    <rect width="100%" height="1.2" fill="#6a5a4c" />
    <rect y="7" width="100%" height="1.6" fill="#050303" />
    <rect y="8.6" width="100%" height="0.8" fill="#4a3e35" />
    <rect y="18" width="100%" height="1.6" fill="#050303" />
    <rect y="23" width="100%" height="1" fill="#3a302a" />
  </svg>
);

const VINE =
  "M22 14C34 2 44 4 46 13C47 20 38 21 38 15M46 13C54 24 66 22 68 13C69 6 60 5 60 11M68 13C76 20 88 18 98 12";
const LEAVES =
  "M31 7Q33 0 40 1Q38 7 31 7ZM54 20Q58 25 64 24Q62 18 54 20ZM76 16Q79 8 86 8Q84 15 76 16ZM98 12L108 11L99 16Z";

// The one carved piece: a lotus with a vine to each side
const Carving = () => (
  <svg className="jhya-carving" viewBox="-112 -8 224 38">
    <path d="M-30 28Q-34 -4 0 -7Q34 -4 30 28Z" fill="#1b1614" stroke="#6a5a4c" />
    {[1, -1].map((side) => (
      <g key={side} transform={`scale(${side} 1)`}>
        <path d={VINE} fill="none" stroke="#a07a48" strokeWidth="2" strokeLinecap="round" />
        <path d={LEAVES} fill="#a07a48" />
      </g>
    ))}
    {[-66, 66, -34, 34, 0].map((lean) => (
      <path
        key={lean}
        transform={`translate(0 23) rotate(${lean})`}
        d="M0 0Q-8 -12 0 -25Q8 -12 0 0Z"
        fill={lean ? "#8a6638" : "#c99a58"}
        stroke="#0d0a09"
        strokeWidth="1.2"
      />
    ))}
    <circle cy="22" r="3.4" fill="#ffc861" />
  </svg>
);

export const Beams = () => (
  <div className="absolute inset-0 pointer-events-none" aria-hidden>
    {["tl", "tr", "bl", "br"].map((corner) => (
      <Wing key={corner} corner={corner} />
    ))}
    <Beam place="lintel" />
    <Carving />
    <Beam place="sill" />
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
