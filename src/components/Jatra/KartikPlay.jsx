import React from "react";
import NewarFigure from "./NewarFigure";
import { Bhusya, Dhime, Muhali, Ponga } from "./DhimeBand";

/* The night of Narasimha at Kartik Naach, on the dabali in Patan. King
   Hiranyakashipu strikes a pillar made of Nepali paper, Narasimha tears out of
   it, the king falls, and the boy Prahlad is safe.

   Everything is drawn as it stands at the end; the animations in Jatra.css (class
   `act`) play the story up to there once, each time the section is reached. */

const GOLD = "#ffb52e";
const GOLD_DARK = "#a8620c";
const INK = "#2c0b18";
const CRIMSON = "#a3122f";
const PAPER = "#f3e4c4";

const range = (count) => Array.from({ length: count }, (_, i) => i);

/* ---------- Pillar ---------- */

// The tear, as [x, y] from the bottom up. The left half is mirrored, so it takes
// the tear the other way round and the two fit together until they part
const TEAR = [[0, 262], [9, 200], [-7, 150], [10, 104], [-8, 60], [8, 14], [-9, -34], [9, -80], [-6, -126], [8, -170], [-5, -206], [0, -236]];
const tearPath = (way) => TEAR.map(([x, y]) => `L${x * way} ${y}`).join("");

const PillarHalf = ({ way = 1 }) => (
  <>
    <path d={`M76 -236V262${tearPath(way)}Z`} fill={PAPER} />
    <path d="M52 -236H76V262H52Z" fill="#c9ab7c" opacity="0.5" />
    {[-150, -40, 70, 180].map((y) => (
      <g key={y}>
        <path d={`M8 ${y - 16}H76V${y + 4}H8Z`} fill={CRIMSON} />
        <path d={`M8 ${y - 16}H76M8 ${y + 4}H76`} stroke={GOLD} strokeWidth="4" />
        <path d={`M40 ${y + 24}Q58 ${y + 42} 40 ${y + 64}Q22 ${y + 42} 40 ${y + 24}Z`} fill="#d9305f" stroke={GOLD_DARK} strokeWidth="2" />
      </g>
    ))}
    {/* Gilt capital */}
    <path d="M0 -262H98L88 -236H0ZM0 -236H84V-222H0Z" fill="url(#nara-gold)" stroke={GOLD_DARK} strokeWidth="3" />
  </>
);

// Scraps of paper: where each one starts, and how far it flies
const SCRAPS = range(26).map((i) => {
  const side = i % 2 ? 1 : -1;
  return {
    x: side * (8 + ((i * 29) % 62)),
    y: -210 + ((i * 67) % 400),
    size: 9 + ((i * 5) % 12),
    fill: [PAPER, PAPER, "#dcc397", CRIMSON][i % 4],
    fly: {
      "--fx": `${side * (130 + ((i * 53) % 330))}px`,
      "--fy": `${-120 + ((i * 41) % 260)}px`,
      "--spin": `${side * (200 + ((i * 37) % 400))}deg`,
    },
  };
});

export const PaperPillar = () => (
  <g>
    <circle className="act play-flash" cy="-10" r="360" fill="url(#fire-glow)" />
    <g transform="scale(-1 1)">
      <g className="act play-pillar"><PillarHalf way={-1} /></g>
    </g>
    <g className="act play-pillar"><PillarHalf /></g>
    {SCRAPS.map(({ x, y, size, fill, fly }) => (
      <g key={`${x},${y}`} transform={`translate(${x} ${y})`}>
        <path
          className="act play-scrap"
          style={fly}
          d={`M${-size} ${-size * 0.6}L${size * 0.4} ${-size}L${size} ${size * 0.3}L${size * 0.1} ${size * 0.5}L${-size * 0.5} ${size}Z`}
          fill={fill}
        />
      </g>
    ))}
  </g>
);

/* ---------- Hiranyakashipu, chin at 0,0 ---------- */

const King = () => (
  <g transform="translate(-322 128) scale(1.9)">
    <g className="act play-king">
      {/* Shield arm */}
      <path d="M-20 14L-36 34L-28 46" stroke="#1d5a78" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-5 -4H5L7 9Q0 14 -7 9Z" fill="#a9622f" />
      {/* Brocade robe and gilt collar */}
      <path d="M-27 130L-26 22Q-21 8 -8 5H8Q21 8 26 22L27 130Z" fill="#1d5a78" />
      <path d="M-16 34l4 6l-4 6l-4 -6ZM14 30l4 6l-4 6l-4 -6ZM-2 46l4 6l-4 6l-4 -6ZM16 76l4 6l-4 6l-4 -6ZM-14 78l4 6l-4 6l-4 -6Z" fill={GOLD} opacity="0.85" />
      <path d="M-22 10Q0 42 22 10L16 6Q0 26 -16 6Z" fill={GOLD} stroke={GOLD_DARK} />
      <path d="M-26 58Q0 66 26 58V68Q0 76 -26 68Z" fill={CRIMSON} stroke={GOLD} strokeWidth="1.2" />
      {/* Hair, painted face, moustache */}
      <path d="M-15 -20Q-22 2 -15 9L-9 0V-20ZM15 -20Q22 2 15 9L9 0V-20Z" fill={INK} />
      <path d="M-13 -14Q-14 -29 0 -29Q14 -29 13 -14Q12 3 0 4Q-12 3 -13 -14Z" fill="#d07a35" />
      <circle cx="-14" cy="-7" r="3" fill="none" stroke={GOLD} strokeWidth="2" />
      <circle cx="14" cy="-7" r="3" fill="none" stroke={GOLD} strokeWidth="2" />
      <path d="M-4 -26H4M-3.5 -23.500H3.5" stroke="#fff9ee" strokeWidth="1.3" />
      <path d="M-11 -5.500Q-6 -9 0 -5.500Q6 -9 11 -5.500Q7 -1.5 0 -4Q-7 -1.5 -11 -5.500Z" fill={INK} />
      <g className="act play-glare">
        <path d="M-10 -18L-2 -15M10 -18L2 -15" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M-10 -13Q-6 -17 -2 -12Q-6 -9 -10 -13ZM10 -13Q6 -17 2 -12Q6 -9 10 -13Z" fill="#fff9ee" stroke={INK} strokeWidth="0.8" />
        <circle cx="-5.5" cy="-12.8" r="1.5" fill={INK} />
        <circle cx="6.5" cy="-12.8" r="1.5" fill={INK} />
      </g>
      <g className="act play-faint" stroke={INK} strokeWidth="1.7" fill="none" strokeLinecap="round">
        <path d="M-10 -13Q-6 -9.5 -2 -13M10 -13Q6 -9.5 2 -13M-10 -16L-4 -18M10 -16L4 -18" />
        <ellipse cy="0" rx="2.6" ry="1.8" fill="#5c0c1c" stroke="none" />
      </g>
      {/* Crown */}
      <path d="M-15 -23L-18 -41L-9 -34L0 -52L9 -34L18 -41L15 -23Q0 -29 -15 -23Z" fill={GOLD} stroke={GOLD_DARK} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cy="-36" r="3" fill="#2c8a57" />
      <circle cx="-10" cy="-29" r="1.8" fill={CRIMSON} />
      <circle cx="10" cy="-29" r="1.8" fill={CRIMSON} />
      {/* Shield */}
      <circle cx="-30" cy="48" r="17" fill="#6b2a22" stroke={GOLD} strokeWidth="3" />
      <circle cx="-30" cy="48" r="5" fill={GOLD} />
      {/* Sword arm */}
      <g className="act play-sword">
        <path d="M47 -8L56 -62L62 -66L62 -58L52 -6Z" fill="#dfe6f2" stroke="#7d8aa5" />
        <path d="M41 -11L58 -4" stroke={GOLD} strokeWidth="4" strokeLinecap="round" />
        <path d="M20 14L38 18L47 0" stroke="#1d5a78" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="47" cy="0" r="5.5" fill="#a9622f" />
      </g>
    </g>
  </g>
);

/* ---------- Prahlad: a boy with folded hands ---------- */

const Prahlad = () => (
  <g transform="translate(362 138) scale(1.65)">
    <g className="play-prahlad">
      <path d="M-22 100L-21 22Q-17 8 -6 5H6Q17 8 21 22L22 100Z" fill="#c98a5e" />
      <path d="M-23 100L-22 48Q0 56 22 48L23 100Z" fill="#ffb52e" />
      <path d="M-21 20L16 52H28L-12 8Z" fill="#f28a20" />
      <path d="M-5 -4H5L6 8Q0 12 -6 8Z" fill="#a9694a" />
      <path d="M-13 -14Q-14 -29 0 -29Q14 -29 13 -14Q12 3 0 4Q-12 3 -13 -14Z" fill="#c98a5e" />
      {/* Hair with a topknot */}
      <path d="M-14 -12Q-17 -33 0 -33Q17 -33 14 -12Q11 -24 0 -24Q-11 -24 -14 -12Z" fill={INK} />
      <circle cy="-37" r="6.5" fill={INK} />
      <path d="M-6 -33H6" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M-2.5 -22Q0 -13 2.5 -22" stroke="#fff9ee" strokeWidth="1.5" fill="none" />
      <path d="M-9 -10Q-6 -7 -3 -10M3 -10Q6 -7 9 -10" stroke={INK} strokeWidth="1.7" fill="none" strokeLinecap="round" />
      <path d="M-4 -3Q0 0 4 -3" stroke={INK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Namaste */}
      <path d="M-19 18L-18 42L-3 32M19 18L18 42L3 32" stroke="#c98a5e" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-5 38Q-7 24 0 13Q7 24 5 38Z" fill="#d79a6d" stroke="#8a5236" />
      <path d="M0 15V37" stroke="#8a5236" />
    </g>
  </g>
);

/* ---------- The dabali, its lamps and torches ---------- */

const Flame = ({ x, y, size = 1, late }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <circle cy="-14" r="24" className="jatra-halo" />
    <path className="jatra-flame" style={{ animationDelay: `${late}s` }} d="M0 -30C8 -17 9 -5 0 0C-9 -5 -8 -17 0 -30Z" />
  </g>
);

const LAMPS = range(15).map((i) => (i - 7) * 78);

const Dabali = () => (
  <>
    <path d="M-650 246H650V262H-650Z" fill="#8c8496" />
    <path d="M-650 246H650" stroke="#c9c2d4" strokeWidth="3" />
    <path d="M-636 262H636V420H-636Z" fill="#6e2f28" />
    <path d="M-636 280H636M-636 298H636M-636 316H636" stroke="#4a1a1a" strokeWidth="2.5" />
    <path d="M-636 271H636M-636 289H636M-636 307H636" stroke="#4a1a1a" strokeWidth="18" strokeDasharray="2.5 40" />
    {LAMPS.map((x, i) => (
      <g key={x}>
        <path d={`M${x - 13} 235H${x + 13}Q${x + 9} 247 ${x} 247Q${x - 9} 247 ${x - 13} 235Z`} fill="#b5561f" />
        <Flame x={x} y={236} size={0.62} late={(i % 5) * -0.2} />
      </g>
    ))}
    {[-672, 672].map((x, i) => (
      <g key={x}>
        <path d={`M${x - 5} 100H${x + 5}V380H${x - 5}Z`} fill="#4a2414" />
        <path d={`M${x - 17} 78H${x + 17}L${x + 9} 104H${x - 9}Z`} fill="#b06f12" stroke="#5c2a10" strokeWidth="2" />
        <Flame x={x} y={80} size={1.7} late={i * -0.4} />
      </g>
    ))}
  </>
);

/* ---------- Musicians on both sides ---------- */

// `to` is where they gather once the play is over and the mist has taken the rest
const MUSICIANS = [
  { x: -775, to: -75, play: Dhime, topi: "dhaka" },
  { x: -905, to: -225, play: Muhali },
  { x: -1040, to: -365, play: Ponga, side: -1, topi: "dhaka" },
  { x: 775, to: 75, play: Bhusya, patuka: "#f0e6d8" },
  { x: 905, to: 225, play: Dhime, topi: "dhaka" },
  { x: 1040, to: 365, play: Ponga },
];

export const Musicians = () =>
  MUSICIANS.map(({ x, to, side = 1, play, ...dress }, i) => (
    <g key={x} className="nara-musician" style={{ "--gather": `${to - x}px` }}>
      <g transform={`translate(${x} 128) scale(${1.6 * side} 1.6)`}>
        <g className="band-player" style={{ "--beat": `${(i % 2) * -0.65}s` }}>
          <NewarFigure {...dress} />
          {play()}
        </g>
      </g>
    </g>
  ));

// In front of Narasimha
const KartikPlay = () => (
  <>
    <King />
    <Prahlad />
    <Dabali />
  </>
);

export default KartikPlay;
