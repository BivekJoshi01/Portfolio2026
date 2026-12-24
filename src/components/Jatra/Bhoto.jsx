import React from "react";
import NewarFigure, { CLOTH, SKIN } from "./NewarFigure";

/* Bhoto Jatra, the end of the Machhindranath festival: two men step out of the
   shrine onto the balcony of the chariot and hold up the black jewelled vest.
   Drawn in the coordinates of Chariot.jsx: centre x 205, balcony floor y 795. */

const f = (value) => +value.toFixed(1);

const VEST =
  "M-36 0L-80 12Q-58 48 -80 86L-98 208Q0 232 98 208L80 86Q58 48 80 12L36 0Q26 52 0 64Q-26 52 -36 0Z";

// Flowers of gems on gold: x, y, size, colour
const GEMS = [
  [-52, 46, 1, "#e0274f"], [52, 46, 1, "#e0274f"],
  [-42, 92, 1.25, "#1f9d63"], [42, 92, 1.25, "#1f9d63"],
  [-60, 136, 1.05, "#2f62d9"], [60, 136, 1.05, "#2f62d9"],
  [-28, 142, 1.05, "#e0274f"], [28, 142, 1.05, "#e0274f"],
  [-68, 184, 1.05, "#e0274f"], [68, 184, 1.05, "#e0274f"],
  [-32, 188, 1.15, "#1f9d63"], [32, 188, 1.15, "#1f9d63"],
];

const Gem = ({ x, y, size, color }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    {Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2;
      return <circle key={i} cx={f(Math.cos(a) * 8)} cy={f(Math.sin(a) * 8)} r="3.6" fill="#f4c24d" />;
    })}
    <circle r="5.4" fill={color} />
    <circle cx="-1.6" cy="-1.8" r="1.5" fill="#fff" opacity="0.8" />
  </g>
);

const SPARKLES = [[-46, 30], [58, 82], [-26, 128], [70, 170], [-74, 196], [22, 176]];

const Vest = () => (
  <>
    <path d={VEST} fill="#0d0910" stroke="#e0a02f" strokeWidth="9" strokeLinejoin="round" />
    <path d={VEST} fill="none" stroke="#fff6df" strokeWidth="3.6" strokeDasharray="0 8" strokeLinecap="round" />
    <path d="M0 64V218" stroke="#e0a02f" strokeWidth="4" />
    {[84, 112, 140, 168, 196].map((y) => (
      <circle key={y} cy={y} r="4.6" fill="#fff6df" stroke="#c98316" strokeWidth="1.6" />
    ))}
    {GEMS.map(([x, y, size, color]) => (
      <Gem key={`${x} ${y}`} {...{ x, y, size, color }} />
    ))}
    {SPARKLES.map(([x, y], i) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        <path
          className="bhoto-sparkle"
          style={{ animationDelay: `${i * -0.55}s` }}
          d="M0 -15Q1.5 -1.5 15 0Q1.5 1.5 0 15Q-1.5 1.5 -15 0Q-1.5 -1.5 0 -15Z"
          fill="#fffbe9"
        />
      </g>
    ))}
  </>
);

// Stands on the left of the vest; the raised hand is on its shoulder
const Attendant = (dress) => (
  <>
    <NewarFigure {...dress} />
    <path d="M-20 14L-38 34L-46 18" stroke={CLOTH} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-50 16L-55 5M-47 14L-49 1M-43 15L-42 3" stroke={SKIN} strokeWidth="3" strokeLinecap="round" />
    <circle cx="-46" cy="16" r="5" fill={SKIN} />
    <path d="M20 14L34 -8L41 -37" stroke={CLOTH} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="42" cy="-43" r="5" fill={SKIN} />
  </>
);

// Sukunda, the oil lamp of every Newar ceremony
const Sukunda = () => (
  <>
    <circle className="jatra-halo" cy="-62" r="62" />
    <path d="M-20 0H20L13 -8H5L7 -20Q26 -26 22 -44H-22Q-26 -26 -7 -20L-5 -8H-13Z" fill="#c98316" stroke="#6b3a10" strokeWidth="2" />
    <path d="M-26 -44H26L20 -36H-20Z" fill="#f0b43c" />
    <g transform="translate(0 -44) scale(2)">
      <path className="jatra-flame" d="M0 -17C6 -8 5 0 0 0C-5 0 -6 -8 0 -17Z" />
    </g>
  </>
);

const Bhoto = () => (
  <>
    <defs>
      <radialGradient id="bhoto-light">
        <stop offset="0" stopColor="#ffc861" stopOpacity="0.75" />
        <stop offset="0.45" stopColor="#ec7a2c" stopOpacity="0.25" />
        <stop offset="1" stopColor="#d9305f" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle className="bhoto-light" cx="205" cy="590" r="300" fill="url(#bhoto-light)" />

    <g className="bhoto-man" style={{ "--from": "110px" }}>
      <g transform="translate(60 568) scale(1.75)">
        <Attendant />
      </g>
    </g>
    <g className="bhoto-man" style={{ "--from": "-110px" }}>
      <g transform="translate(350 568) scale(-1.75 1.75)">
        <Attendant topi="dhaka" patuka="#f0e6d8" />
      </g>
    </g>

    {/* Above the door, so Machhindranath stays in view */}
    <g className="bhoto-vest">
      <g transform="translate(205 482) scale(0.9)">
        <g className="bhoto-unfurl">
          <Vest />
        </g>
      </g>
    </g>

    {[-12, 422].map((x) => (
      <g key={x} className="bhoto-lamp">
        <g transform={`translate(${x} 795) scale(0.6)`}><Sukunda /></g>
      </g>
    ))}
  </>
);

export default Bhoto;
