import React from "react";

/* The fire of Kartik Naach: powdered resin is thrown through a torch and goes
   up in a ball of flame. One slow burst every 5s, the two sides alternating,
   with the glow behind Narasimha in time. Timing lives in Jatra.css (--at). */

const range = (count) => Array.from({ length: count }, (_, i) => i);
const f = (value) => +value.toFixed(1);

const seeded = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const rand = seeded(41);

// Rolling billow: soft lumps all round, the upper side licked into tongues
const billow = (r, stretch) => {
  const [p1, p2, p3] = [rand() * 6, rand() * 6, rand() * 6];
  const points = range(72).map((i) => {
    const a = (i / 72) * Math.PI * 2;
    const up = Math.max(0, -Math.sin(a));
    const lumps = 0.1 * Math.abs(Math.sin(3 * a + p1)) + 0.07 * Math.sin(5 * a + p2);
    const tongues = up ** 1.5 * stretch * (0.35 + 0.65 * Math.abs(Math.sin(4.5 * a + p3)) ** 1.6);
    const reach = r * (0.92 + lumps + tongues);
    // Tongues lean with the draught
    return `${f(Math.cos(a) * reach + up * tongues * r * 0.25)} ${f(Math.sin(a) * reach)}`;
  });
  return `M${points.join("L")}Z`;
};

// Billows leave the torch one after another, each higher, wider and later
const PUFFS = [
  { x: 4, y: -34, r: 36, delay: 0 },
  { x: 30, y: -80, r: 54, delay: 0.08 },
  { x: -8, y: -118, r: 58, delay: 0.17 },
  { x: 72, y: -132, r: 62, delay: 0.25 },
  { x: 24, y: -172, r: 66, delay: 0.34 },
  { x: 88, y: -190, r: 46, delay: 0.42 },
];

// Whole layers are stacked, not whole puffs, so the billows melt into one fire
const FLAME_LAYERS = [
  { fill: "#b3201c", scale: 1.1, stretch: 0.75, drop: 0 },
  { fill: "#ec5a1c", scale: 0.92, stretch: 0.65, drop: 4 },
  { fill: "#ff9f2b", scale: 0.7, stretch: 0.55, drop: 9 },
  { fill: "#ffdf7a", scale: 0.44, stretch: 0.45, drop: 14 },
].map(({ scale, stretch, ...layer }) => ({
  ...layer,
  shapes: PUFFS.map((puff) => billow(puff.r * scale, stretch)),
}));

const SPARKS = range(16).map((i) => ({
  x: f(-50 + rand() * 170),
  y: f(-90 - rand() * 170),
  r: f(2 + rand() * 3),
  delay: f(0.2 + (i % 8) * 0.07),
}));

const POWDER = range(14).map((i) => {
  // Arc from the throwing hand to the torch flame
  const t = i / 13;
  return {
    x: f(128 - 122 * t),
    y: f(50 - 62 * t - Math.sin(t * Math.PI) * 34 + (rand() - 0.5) * 14),
    r: f(1.6 + rand() * 2.2),
    delay: f(-0.3 + t * 0.28),
  };
});

// Marigolds hung round the neck, over the waistcoat
const GARLAND = range(15).map((i) => {
  const a = (i / 14) * Math.PI;
  return { x: f(88 - Math.cos(a) * 23), y: f(116 + Math.sin(a) * 66) };
});

/* Jyapu dress: white tapalan closed on the slant with ties, black waistcoat,
   wound patuka with hanging ends, and a topi.
   Drawn for the right-hand side with the torch flame at 0,0 */
const Thrower = ({ topi, patuka, edge }) => (
  <>
    {/* Tapalan, flaring below the waist */}
    <path d="M38 330L34 150Q38 118 76 112H100Q138 118 142 150L138 230L148 330Z" fill="#e6dcea" />
    <path d="M76 112L106 178M100 112L82 142" stroke="#8f84a8" strokeWidth="2.5" fill="none" />
    <path d="M96 160L86 165M96 160L88 171M105 176L95 181M105 176L97 187" stroke="#c22a4c" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M58 252L54 330M80 254L79 330M104 254L107 330M124 250L132 330" stroke="#a99dba" strokeWidth="2.5" />
    {/* Waistcoat with a stitched edge */}
    <path
      d="M46 123L74 112Q66 160 74 232H40L38 150ZM130 123L102 112Q112 160 106 232H138L139 150Z"
      fill="#17111d"
      stroke={edge}
      strokeWidth="2.5"
    />
    <path d="M46 190H62M116 190H132" stroke={edge} strokeWidth="2.5" />
    {/* Patuka */}
    <path d="M37 220Q88 232 141 220L142 250Q88 262 36 250Z" fill={patuka} />
    <path d="M37 229Q88 241 141 229M37 239Q88 251 141 239" stroke="#2c0b18" strokeOpacity="0.4" strokeWidth="2" fill="none" />
    <path d="M56 252L74 254L70 306L50 302ZM70 254L84 254L88 294L74 296Z" fill={patuka} stroke="#2c0b18" strokeOpacity="0.4" strokeWidth="1.5" />
    <path d="M52 294L70 298M75 288L87 286" stroke="#ffe09a" strokeWidth="3" />
    {GARLAND.map(({ x, y }, i) => (
      <circle key={x} cx={x} cy={y} r="5.4" fill={i % 3 ? "#f5a623" : "#e2701c"} />
    ))}

    {/* Torch and the arm holding it */}
    <path d="M-5 26L5 26L16 172L6 173Z" fill="#6b2a22" />
    <path d="M-13 0H13L8 34H-8Z" fill="#b06f12" stroke="#5c2a10" strokeWidth="2" />
    <path d="M-11 9H11M-10 18H10M-9 27H9" stroke="#5c2a10" strokeWidth="2" />
    <path d="M44 128Q24 160 8 122L-2 128Q6 186 36 182Q58 172 62 142Z" fill="#e6dcea" stroke="#8f84a8" strokeWidth="2" />
    <path d="M-4 112Q8 104 18 112Q22 126 12 132Q-2 134 -4 112Z" fill="#a86a4f" />

    {/* Arm that has just thrown the resin */}
    <path d="M132 124Q162 118 158 86L146 60L132 66L138 90Q132 102 116 118Z" fill="#e6dcea" stroke="#8f84a8" strokeWidth="2" />
    <path d="M130 64Q122 50 130 42Q142 36 150 46Q154 58 146 64Z" fill="#a86a4f" />
    <path d="M130 44L120 36M136 41L130 30M143 41L142 29" stroke="#a86a4f" strokeWidth="5" strokeLinecap="round" />

    {/* Head turned up to the fire */}
    <path d="M78 96H100V118Q88 126 78 118Z" fill="#965b43" />
    <path d="M64 70Q64 44 88 44Q112 44 112 72Q110 104 88 106Q66 104 64 70Z" fill="#a86a4f" />
    {topi === "dhaka" ? (
      <>
        <path d="M64 60L68 28Q92 18 112 32L113 62Q88 52 64 60Z" fill="#c22a4c" />
        <path d="M66 52L73 42L80 50L87 40L94 50L101 41L108 51" fill="none" stroke="#ffe09a" strokeWidth="3" />
      </>
    ) : (
      <>
        <path d="M64 60L67 34Q92 16 113 22L113 62Q88 52 64 60Z" fill="#17111d" stroke={edge} strokeWidth="2.5" />
        <path d="M65 52Q88 44 113 53" stroke={edge} strokeWidth="2" fill="none" />
      </>
    )}
    <path d="M88 63V69" stroke="#d9305f" strokeWidth="5" strokeLinecap="round" />
    <path d="M70 72Q75 67 80 72M92 72Q97 67 102 72" stroke="#2c0b18" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <path d="M74 88Q84 98 95 88Z" fill="#fff9ee" stroke="#2c0b18" strokeWidth="2" />
    {/* Firelight on the near edge */}
    <path d="M64 66Q62 92 78 102" stroke="#ffb52e" strokeWidth="4" fill="none" opacity="0.75" strokeLinecap="round" />
  </>
);

const Burst = () => (
  <>
    {POWDER.map((grain, i) => (
      <circle
        key={i}
        className="fire-powder"
        cx={grain.x}
        cy={grain.y}
        r={grain.r}
        style={{ "--late": `${grain.delay}s` }}
      />
    ))}
    {FLAME_LAYERS.map(({ fill, drop, shapes }) => (
      <g key={fill} fill={fill}>
        {PUFFS.map(({ x, y, delay }, i) => (
          <g key={y} transform={`translate(${x} ${y + drop})`}>
            <path className="fire-puff" style={{ "--late": `${delay}s` }} d={shapes[i]} />
          </g>
        ))}
      </g>
    ))}
    {SPARKS.map((spark, i) => (
      <circle
        key={i}
        className="fire-spark"
        cx={spark.x}
        cy={spark.y}
        r={spark.r}
        style={{ "--late": `${spark.delay}s` }}
      />
    ))}
    {/* The torch itself never goes out */}
    <g className="fire-torch">
      <path d="M0 -62C20 -34 22 -10 12 4Q0 12 -12 4C-22 -10 -14 -28 0 -62Z" fill="#e2502c" />
      <path d="M1 -44C13 -24 14 -6 8 3Q0 8 -8 3C-14 -8 -8 -20 1 -44Z" fill="#ffb52e" />
      <path d="M0 -24C7 -12 7 -2 4 2Q0 4 -4 2C-7 -4 -4 -12 0 -24Z" fill="#fff3c4" />
    </g>
  </>
);

const SIDES = [
  { place: "translate(392 24)", at: "0s", topi: "bhadgaunle", patuka: "#d9305f", edge: "#c98316" },
  { place: "translate(-392 24) scale(-1 1)", at: "2.5s", topi: "dhaka", patuka: "#f0e6d8", edge: "#b8405f" },
];

const KartikFire = () =>
  SIDES.map(({ place, at, ...dress }) => (
    <g key={at} transform={place} style={{ "--at": at }}>
      <Thrower {...dress} />
      <Burst />
    </g>
  ));

// Firelight behind the dancer, brightening with each burst
const Glow = () => (
  <>
    <defs>
      <radialGradient id="fire-glow">
        <stop offset="0" stopColor="#ff8a1e" stopOpacity="0.55" />
        <stop offset="0.5" stopColor="#d9305f" stopOpacity="0.18" />
        <stop offset="1" stopColor="#d9305f" stopOpacity="0" />
      </radialGradient>
    </defs>
    {SIDES.map(({ at }, i) => (
      <circle
        key={at}
        className="fire-glow"
        style={{ "--at": at }}
        cx={i ? -400 : 400}
        cy="-60"
        r="330"
        fill="url(#fire-glow)"
      />
    ))}
  </>
);

KartikFire.Glow = Glow;

export default KartikFire;
