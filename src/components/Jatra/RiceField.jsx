import React from "react";
import NewarFigure, { SKIN, CLOTH } from "./NewarFigure";

/* After Bhoto Jatra it is Asar, rice-planting time: the crowd has gone home and
   Jyapu farmers plant the fields around the chariot. Flooded paddies between
   grass bunds; seedlings come up row by row behind the planters. Jatra.css
   sizes it and brings it all in. */

const WIDTH = 3600;
const HEIGHT = 230;
const FAR = 96; // water line of the far paddy
const MID = 146; // bund between the two

const n = (value) => +value.toFixed(1);
// Repeatable scatter
const scatter = (seed) => Math.abs(Math.sin(seed * 91.7 + 4.3) * 43758.5453) % 1;

/* ---------- Ground ---------- */

const bund = (y, thick, seed) => {
  let top = `M0 ${y}`;
  for (let x = 60; x <= WIDTH; x += 60) {
    top += `Q${x - 30} ${n(y - 3 - scatter(seed + x) * 5)} ${x} ${y}`;
  }
  return `${top}V${y + thick}H0Z`;
};
const blades = (y, seed) => {
  let d = "";
  for (let x = 6; x < WIDTH; x += 13) {
    const h = 5 + scatter(seed + x) * 7;
    d += `M${x} ${y}l${n(scatter(x) * 5 - 2.5)} ${n(-h)}`;
  }
  return d;
};
// Far to near
const HILLS = [[-40, 75, 420], [15, 50, 330], [55, 28, 260]].map(([y, rise, step], row) => {
  let d = `M0 ${y}`;
  for (let x = 0; x < WIDTH; x += step) {
    const top = n(y - rise * (0.5 + scatter(x + row)));
    d += `C${n(x + step * 0.3)} ${top} ${n(x + step * 0.7)} ${top} ${x + step} ${y}`;
  }
  return `${d}V${FAR}H0Z`;
});
// Light on the water
const glints = [FAR + 14, FAR + 32, MID + 22, MID + 46, MID + 68]
  .map((y, row) => {
    let d = "";
    for (let x = scatter(row) * 90; x < WIDTH; x += 120 + scatter(x) * 130) {
      d += `M${n(x)} ${y}h${n(24 + scatter(x + 3) * 40)}`;
    }
    return d;
  })
  .join("");

// One row of seedlings: a few leaves each, bigger the nearer they stand
const seedlings = (y, step, size) => {
  let d = "";
  for (let x = scatter(y) * step; x < WIDTH; x += step) {
    const at = n(x + scatter(x + y) * 5);
    d += `M${at} ${y}q${n(-size * 0.2)} ${n(-size * 0.7)} ${n(-size * 0.55)} ${n(-size * 0.9)}M${at} ${y}v${n(-size * 1.15)}M${at} ${y}q${n(size * 0.2)} ${n(-size * 0.7)} ${n(size * 0.55)} ${n(-size * 0.9)}`;
  }
  return d;
};
const FAR_ROWS = [FAR + 8, FAR + 17, FAR + 27].map((y, i) => seedlings(y, 19, 8 + i * 1.5));
const NEAR_ROWS = [MID + 16, MID + 28, MID + 41].map((y, i) => seedlings(y, 26, 13 + i * 2));

/* ---------- People ---------- */

const BUNDLE = "M-5 0L-9 -15M-3 0L-4 -18M0 0V-19M3 0L4 -18M5 0L9 -15";

const Bundle = ({ x, y, turn = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <path d={BUNDLE} stroke="#4f9a2f" strokeWidth="3" strokeLinecap="round" />
    <path d="M-5 -2H5" stroke="#e8c877" strokeWidth="2.4" />
  </g>
);

/* Bent over the water, facing left, feet at 0,0. The upper body turns at the hip,
   so the planting hand dips to the water and comes up again */
const Planter = ({ x, y, size = 1, flip, man, delay, late }) => (
  <g className="ropai-person" style={{ "--late": `${late}s` }}>
    <g transform={`translate(${x} ${y}) scale(${flip ? -size : size} ${size})`}>
      <path d="M-26 1Q0 -5 34 1Q4 7 -26 1Z" fill="#fff" opacity="0.4" />
      <path d="M1 0L3 -26H11L9 0ZM17 0L16 -26H24L25 0Z" fill={SKIN} />
      {man ? (
        <path d="M0 -20L2 -56Q14 -64 26 -54L27 -20H15L14 -36L12 -20Z" fill={CLOTH} />
      ) : (
        <>
          <path d="M-2 -18L2 -56Q14 -64 26 -54L30 -18Z" fill="#1d1522" />
          <path d="M-2 -18L-1.4 -24H29.4L30 -18Z" fill="#d9305f" />
        </>
      )}
      <g className="ropai-bend" style={{ animationDelay: `${delay}s` }}>
        <path d="M-24 -46L-17 -26L-12 -24L-14 -46Z" fill={man ? CLOTH : "#8f2444"} />
        <Bundle x={-13} y={-14} turn={-24} />
        <circle cx="-14" cy="-22" r="4" fill={SKIN} />
        <path
          d="M26 -56Q14 -70 -10 -62Q-30 -58 -36 -47Q-32 -38 -20 -39Q4 -40 22 -42Z"
          fill={man ? "#2a2140" : "#b52f55"}
        />
        {/* Patuka at the waist */}
        <path d="M10 -65Q18 -64 25 -58L22 -42L9 -41Z" fill={man ? "#d9305f" : CLOTH} />
        {!man && <path d="M-32 -53Q-14 -66 8 -65L6 -58Q-14 -58 -28 -45Z" fill="#fff6e6" />}
        {/* The planting arm */}
        <path d="M-35 -48L-41 -24L-39 -8L-33 -8L-33 -24L-24 -42Z" fill={man ? CLOTH : "#8f2444"} />
        <path d="M-40 -14L-39 -4H-33L-33 -14Z" fill={SKIN} />
        <path d="M-37 3L-42 -8M-36 3V-9M-35 3L-30 -7" stroke="#4f9a2f" strokeWidth="2.4" strokeLinecap="round" />
        {/* Head, looking at the work */}
        <path d="M-34 -52L-42 -48L-40 -38L-32 -42Z" fill="#965b43" />
        <circle cx="-47" cy="-41" r="10.5" fill={SKIN} />
        {man ? (
          <path d="M-58 -46Q-54 -62 -38 -55L-36 -44Q-47 -52 -58 -46Z" fill="#c22a4c" />
        ) : (
          <>
            <path d="M-57 -46Q-52 -56 -41 -51Q-34 -46 -37 -35Q-44 -40 -46 -47Q-51 -49 -57 -46Z" fill="#1a0f14" />
            <circle cx="-35" cy="-49" r="6" fill="#1a0f14" />
            <circle cx="-34" cy="-54" r="2.6" fill="#ffc531" />
          </>
        )}
        <path d="M-54 -39Q-52 -37 -50 -39M-53 -33Q-50 -31 -48 -34" stroke="#2c0b18" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </g>
    </g>
  </g>
);

// Along the bund with seedlings in the two baskets of a kharpan
const Carrier = () => (
  <g className="ropai-walk">
    <g className="ropai-step">
      <g transform={`translate(0 ${FAR - 62}) scale(0.5)`}>
        <path d="M-12 128L-13 152H-3L-2 128ZM12 128L13 152H3L2 128Z" fill={SKIN} />
        <NewarFigure topi="dhaka" />
        <path d="M-96 13Q0 -6 96 13" stroke="#a8743a" strokeWidth="6" strokeLinecap="round" fill="none" />
        {[-92, 92].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M0 12L-22 72M0 12L22 72" stroke="#7a5228" strokeWidth="2" />
            <Bundle x={-11} y={72} turn={-12} />
            <Bundle x={11} y={72} turn={12} />
            <Bundle x={0} y={70} />
            <path d="M-26 70H26Q22 92 0 92Q-22 92 -26 70Z" fill="#c08a45" />
            <path d="M-24 78H24" stroke="#7a5228" strokeWidth="2" />
          </g>
        ))}
        <path d="M20 14L40 20L34 -2L27 0L30 11L20 6ZM-20 14L-40 20L-34 -2L-27 0L-30 11L-20 6Z" fill={CLOTH} />
        <circle cx="31" cy="-3" r="5" fill={SKIN} />
        <circle cx="-31" cy="-3" r="5" fill={SKIN} />
      </g>
    </g>
  </g>
);

// Resting on the bund with the ku, the Jyapu hoe
const HoeMan = ({ x }) => (
  <g className="ropai-person" style={{ "--late": "1.4s" }}>
    <g transform={`translate(${x} ${FAR - 62}) scale(0.5)`}>
      <path d="M-12 128L-13 152H-3L-2 128ZM12 128L13 152H3L2 128Z" fill={SKIN} />
      <NewarFigure />
      <path d="M44 -34V146" stroke="#8a5a2c" strokeWidth="6" strokeLinecap="round" />
      <path d="M40 132H50L74 150L68 158L40 146Z" fill="#59636b" />
      <path d="M20 14L36 30L46 12L39 6L34 14L22 4Z" fill={CLOTH} />
      <circle cx="44" cy="8" r="6" fill={SKIN} />
      <path d="M-20 12L-34 38L-20 54L-15 48L-23 38L-15 22Z" fill={CLOTH} />
    </g>
  </g>
);

// Bakulla, the egrets that follow the planting
const Egret = ({ x, y, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <path d="M1 0V-13M6 0V-13" stroke="#3a3330" strokeWidth="1.5" />
    <path d="M-5 -17Q4 -26 19 -13Q8 -9 -1 -11Q-7 -13 -5 -17Z" fill="#fff" />
    <path d="M-3 -16Q-10 -24 -4 -30Q-1 -34 -5 -36" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <path d="M-7 -37L-16 -34L-7 -34Z" fill="#f0a020" />
  </g>
);

/* Spread out from the middle, so a phone sees some too. Uneven steps, or they
   would look like a pattern */
const line = (y, step, size, offset) =>
  Array.from({ length: Math.floor(WIDTH / step) }, (_, i) => ({
    x: n(offset + i * step + scatter(i + y) * step * 0.3),
    y: n(y + scatter(i * 3 + y) * 6),
    size,
    flip: scatter(i + y * 2) > 0.62,
    man: i % 3 === 1,
    delay: n(scatter(i * 7 + y) * -2.6),
    late: n(scatter(i * 5 + y) * 1.8),
  }));
const FAR_PLANTERS = line(FAR + 36, 235, 0.72, 90);
const NEAR_PLANTERS = line(HEIGHT - 18, 285, 1.12, 40);

const Row = ({ d, turn, width }) => (
  <path className="ropai-row" style={{ "--turn": turn }} d={d} strokeWidth={width} />
);

const RiceField = () => (
  <svg className="jatra-field" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
    <defs>
      <linearGradient id="ropai-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c9e4ea" />
        <stop offset="0.5" stopColor="#8fc0cf" />
        <stop offset="1" stopColor="#8d9a7e" />
      </linearGradient>
    </defs>
    <g className="ropai-hills">
      <path d={HILLS[0]} fill="#a9cdd3" />
      <path d={HILLS[1]} fill="#86b48f" />
      <path d={HILLS[2]} fill="#6da35c" />
    </g>
    <Carrier />
    <HoeMan x={1530} />
    <HoeMan x={2660} />

    <path d={blades(FAR - 4, 1)} stroke="#6fae3f" strokeWidth="2" />
    <rect y={FAR} width={WIDTH} height={HEIGHT - FAR} fill="url(#ropai-water)" />
    <path d={bund(FAR - 6, 10, 2)} fill="#5c9438" />
    <path d={`M0 ${FAR + 4}H${WIDTH}`} stroke="#6b4a2c" strokeWidth="3" />
    <path d={glints} stroke="#fff" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />

    <g fill="none" stroke="#5aa834" strokeLinecap="round">
      {FAR_ROWS.map((d, i) => (
        <Row key={i} d={d} turn={i} width="1.7" />
      ))}
    </g>
    <Egret x={1250} y={FAR + 30} />
    <Egret x={1905} y={FAR + 26} flip />
    <Egret x={2440} y={FAR + 31} />
    {FAR_PLANTERS.map((planter) => (
      <Planter key={planter.x} {...planter} />
    ))}

    <path d={blades(MID - 2, 5)} stroke="#6fae3f" strokeWidth="2.4" />
    <path d={bund(MID - 4, 11, 7)} fill="#4f8631" />
    <path d={`M0 ${MID + 7}H${WIDTH}`} stroke="#5d3f25" strokeWidth="4" />
    <g fill="none" stroke="#4a9a2a" strokeLinecap="round">
      {NEAR_ROWS.map((d, i) => (
        <Row key={i} d={d} turn={i + 1.5} width="2.3" />
      ))}
    </g>
    {NEAR_PLANTERS.map((planter) => (
      <Planter key={planter.x} {...planter} />
    ))}
  </svg>
);

export default RiceField;
