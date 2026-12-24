import React from "react";
import NewarFigure, { CLOTH, SKIN } from "./NewarFigure";

/* Dhime baja at the music player: dhime drums, bhusya cymbals, a muhali, and
   ponga horns at both ends. They keep still until the player sets data-music on
   the page, see Jatra.css. */

const sleeve = { stroke: CLOTH, strokeWidth: 9, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };

export const Dhime = () => (
  <>
    <path d="M-30 32H30V68H-30Z" fill="#7d2a26" />
    <path d="M-30 37H30M-30 63H30" stroke="#d99a2b" strokeWidth="3" />
    <path d="M-30 40L-20 60L-10 40L0 60L10 40L20 60L30 40" stroke="#f0dcc0" strokeWidth="1.6" fill="none" />
    <ellipse cx="-30" cy="50" rx="8" ry="19" fill="#f0dcc0" stroke="#5c2a10" strokeWidth="2" />
    <ellipse cx="30" cy="50" rx="8" ry="19" fill="#f0dcc0" stroke="#5c2a10" strokeWidth="2" />
    <path d="M-18 9L-26 33M18 9L26 33" stroke="#d9305f" strokeWidth="3" />
    {/* Cane in one hand, open palm on the other skin */}
    <g className="band-arm" style={{ transformOrigin: "-20px 14px" }}>
      <path d="M-20 14L-35 22L-42 34" {...sleeve} />
      <path d="M-46 24L-38 52" stroke="#d99a2b" strokeWidth="3" strokeLinecap="round" />
      <circle cx="-43" cy="37" r="4.6" fill={SKIN} />
    </g>
    <g className="band-arm band-arm-off" style={{ transformOrigin: "20px 14px" }}>
      <path d="M20 14L36 22L43 36" {...sleeve} />
      <path d="M40 36L46 36L42 50L37 48Z" fill={SKIN} />
    </g>
  </>
);

export const Bhusya = () => (
  <>
    {[-1, 1].map((side) => (
      <g key={side} transform={`scale(${side} 1)`}>
        <g className="band-cymbal">
          <path d="M20 14L38 34L24 31" {...sleeve} />
          <ellipse cx="11" cy="29" rx="8" ry="21" fill="#f0b43c" stroke="#7a4a12" strokeWidth="1.6" transform="rotate(14 11 29)" />
          <ellipse cx="13" cy="29" rx="4" ry="9" fill="#c07d1e" transform="rotate(14 13 29)" />
          <circle cx="21" cy="30" r="5" fill={SKIN} />
        </g>
      </g>
    ))}
  </>
);

export const Muhali = () => (
  <>
    <path d="M-2 -4L2 -4L7 34L-7 34Z" fill="#4a2218" />
    <path d="M-7 33H7L14 47Q0 53 -14 47Z" fill="#e0a02f" stroke="#7a4a12" strokeWidth="1.4" />
    <path d="M-2 4H2M-3 12H3M-4 20H4" stroke="#e0a02f" strokeWidth="1.6" />
    <path d="M-20 14L-26 30L-8 24M20 14L26 28L8 14" {...sleeve} />
    <circle cx="-5" cy="22" r="4.4" fill={SKIN} />
    <circle cx="5" cy="13" r="4.4" fill={SKIN} />
  </>
);

// Long copper horn, blown up over the crowd
export const Ponga = () => (
  <g className="band-horn">
    <path d="M1 -6Q18 -46 22 -92T42 -172L49 -170Q34 -130 29 -90T5 -4Z" fill="#c9762e" stroke="#7a3f12" strokeWidth="1.2" />
    <path d="M42 -171Q38 -186 34 -192Q50 -198 62 -186Q53 -180 49 -169Z" fill="#e0a02f" stroke="#7a4a12" strokeWidth="1.4" />
    <path d="M15 -51L23 -49M20 -92L30 -90M27 -131L37 -128" stroke="#ffd98a" strokeWidth="3" />
    <path d="M20 14L33 -4L20 -32M-20 14L-9 26L9 -10" {...sleeve} />
    <circle cx="18" cy="-37" r="4.6" fill={SKIN} />
    <circle cx="10" cy="-19" r="4.6" fill={SKIN} />
  </g>
);

const PLAYERS = [
  { x: 92, side: -1, play: Ponga, topi: "dhaka" },
  { x: 268, play: Dhime },
  { x: 414, play: Bhusya, topi: "dhaka", patuka: "#f0e6d8" },
  { x: 560, play: Dhime, topi: "dhaka" },
  { x: 700, play: Muhali },
  { x: 840, play: Dhime, topi: "dhaka" },
  { x: 986, play: Bhusya, topi: "dhaka", patuka: "#f0e6d8" },
  { x: 1132, play: Dhime },
  { x: 1308, play: Ponga, topi: "dhaka" },
];

const DhimeBand = () => (
  <svg className="jatra-band-art" viewBox="0 0 1400 200">
    {PLAYERS.map(({ x, side = 1, play, ...dress }, i) => (
      <g key={x} transform={`translate(${x} ${i % 2 ? 96 : 88}) scale(${1.35 * side} 1.35)`}>
        <g className="band-player" style={{ "--beat": `${(i % 2) * -0.65}s` }}>
          <NewarFigure {...dress} />
          {play()}
        </g>
      </g>
    ))}
  </svg>
);

export default DhimeBand;
