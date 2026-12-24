import React from "react";
import KartikFire from "./KartikFire";
import KartikPlay, { Musicians, PaperPillar } from "./KartikPlay";

/* Narasimha as danced in Patan's Kartik Naach: gilt mukut, flaming mane, roaring
   mask, brocade costume and raised claws, between two fire throwers. The story
   around him is in KartikPlay.jsx.
   Symmetrical parts are drawn once, on the right, and mirrored. The pupils
   follow the pointer through --mx / --my. */

const INK = "#2c0b18";
const GOLD = "#ffb52e";
const GOLD_DARK = "#a8620c";
const GOLD_LIGHT = "#ffe09a";
const CRIMSON = "#a3122f";
const CREAM = "#fff9ee";

const range = (count) => Array.from({ length: count }, (_, i) => i);
const f = (value) => +value.toFixed(1);
const dot = (x, y, r) => `M${f(x - r)} ${f(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

const Mirrored = ({ children }) => (
  <>
    <g>{children}</g>
    <g transform="scale(-1 1)">{children}</g>
  </>
);

// One ring of flame-shaped locks with a highlight running up each
const Mane = ({ radius, length, width, from, step, count, fill, shine }) =>
  range(count).map((i) => {
    const l = length * (1 + ((i * 7) % 4) * 0.07);
    return (
      <g key={i} transform={`rotate(${from + i * step}) translate(0 ${-radius})`}>
        <path
          d={`M${-width} 6C${f(-width * 1.4)} ${f(-l * 0.5)} ${f(width * 0.1)} ${f(-l * 0.6)} ${f(width * 0.9)} ${f(-l)}C${f(width * 1.6)} ${f(-l * 0.45)} ${f(width * 1.2)} ${f(-l * 0.2)} ${width} 6Z`}
          fill={fill}
        />
        <path
          d={`M${f(-width * 0.4)} 0C${f(-width * 0.6)} ${f(-l * 0.4)} ${f(width * 0.5)} ${f(-l * 0.5)} ${f(width * 0.85)} ${f(-l * 0.84)}M${f(width * 0.4)} 0C${f(width * 0.2)} ${f(-l * 0.3)} ${f(width * 0.9)} ${f(-l * 0.4)} ${f(width * 0.95)} ${f(-l * 0.62)}`}
          fill="none"
          stroke={shine}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    );
  });

/* ---------- Costume ---------- */

const brocade = range(7)
  .flatMap((row) =>
    range(9).map((col) => {
      const x = -144 + col * 36 + (row % 2) * 18;
      const y = 196 + row * 26;
      return Math.abs(x) < 140 ? `M${x} ${y - 9}l6 9l-6 9l-6 -9Z` : "";
    }),
  )
  .join("");

const garland = (halfWidth, top, depth, count, offset = 0) =>
  range(count)
    .filter((i) => i % 2 === offset)
    .map((i) => {
      const t = (i / (count - 1)) * 2 - 1;
      return dot(t * halfWidth, top + depth * Math.sqrt(Math.max(0, 1 - t * t)), 7.5);
    })
    .join("");

const Costume = () => (
  <>
    <path
      d="M-158 372L-176 222Q-150 172 -70 166H70Q150 172 176 222L158 372Z"
      fill="url(#nara-cloth)"
    />
    <path d={brocade} fill={GOLD} opacity="0.75" />
    {/* Sash and sacred thread */}
    <path d="M-150 206L-116 184L112 372H54Z" fill="#2f4fa8" />
    <path d="M-150 206L54 372M-116 184L112 372" stroke={GOLD} strokeWidth="5" />
    {/* Gilt collar in three plates, with jewels and hanging bells */}
    <path d="M-134 178Q0 330 134 178L108 166Q0 262 -108 166Z" fill="url(#nara-gold)" stroke={GOLD_DARK} strokeWidth="3" />
    <path d="M-121 172Q0 296 121 172" fill="none" stroke={CRIMSON} strokeWidth="6" />
    <path d="M-121 172Q0 296 121 172" fill="none" stroke={GOLD_LIGHT} strokeWidth="3" strokeDasharray="1 9" strokeLinecap="round" />
    <path d={garland(118, 188, 122, 31, 0)} fill="#ff8a1e" />
    <path d={garland(118, 188, 122, 31, 1)} fill="#ffc83d" />
    <path d="M0 262L20 286L0 318L-20 286Z" fill="url(#nara-gold)" stroke={GOLD_DARK} strokeWidth="3" />
    <path d={dot(0, 288, 8)} fill="#2c8a57" />
  </>
);

// Drawn for the right arm; swings from the shoulder
const Arm = () => (
  <g className="nara-arm">
    <path
      d="M118 196Q170 168 196 206Q214 236 252 214Q262 206 262 172L262 132L300 134Q308 206 288 240Q250 292 176 268Q128 250 118 196Z"
      fill="url(#nara-cloth)"
      stroke="#5c0c1c"
      strokeWidth="3"
    />
    <path d="M146 206l6 9l-6 9l-6 -9ZM176 228l6 9l-6 9l-6 -9ZM214 238l6 9l-6 9l-6 -9ZM252 232l6 9l-6 9l-6 -9ZM282 200l6 9l-6 9l-6 -9ZM282 166l6 9l-6 9l-6 -9Z" fill={GOLD} />
    {/* Shoulder flare and armlet */}
    <path d="M112 200Q128 152 184 164Q206 172 210 190Q186 184 176 196Q160 186 148 202Q130 194 112 200Z" fill="url(#nara-gold)" stroke={GOLD_DARK} strokeWidth="3" />
    <path d={dot(150, 178, 6) + dot(180, 180, 5)} fill={CRIMSON} />
    <path d="M256 134H306V150H256ZM258 118H304V130H258Z" fill="url(#nara-gold)" stroke={GOLD_DARK} strokeWidth="2.5" />
    <path d={dot(268, 142, 3.5) + dot(281, 142, 3.5) + dot(294, 142, 3.5)} fill="#2f4fa8" />
    {/* Paw with five hooked claws */}
    <path
      d="M260 118Q244 96 252 72Q230 62 226 40Q240 30 254 48Q252 20 266 12Q280 18 276 46Q284 14 300 14Q312 26 300 52Q316 32 330 40Q334 58 312 74Q318 98 302 118Z"
      fill="url(#nara-face)"
      stroke="#8c1c38"
      strokeWidth="3.5"
    />
    <path d="M256 74Q280 58 308 74M262 92Q282 82 302 92" fill="none" stroke="#c5561a" strokeWidth="3.5" />
    <path
      d="M226 44Q206 36 204 12Q220 22 240 36ZM256 18Q246 -6 256 -26Q268 -8 276 18ZM290 18Q294 -8 310 -22Q314 0 308 24ZM320 40Q334 20 354 18Q348 38 332 54Z"
      fill={CREAM}
      stroke={INK}
      strokeWidth="2.5"
    />
  </g>
);

/* ---------- Mask ---------- */

const Side = () => (
  <>
    {/* Ear, ring and tassel */}
    <path d="M112 -58C140 -104 178 -88 168 -46C160 -14 134 -4 116 -14Z" fill="url(#nara-face)" stroke="#8c1c38" strokeWidth="4" />
    <path d="M124 -52C142 -78 160 -70 154 -46C149 -28 134 -22 126 -30Z" fill={CRIMSON} />
    <path d="M130 -48Q142 -60 148 -50M132 -38Q142 -46 146 -40" stroke="#ee6a2c" strokeWidth="2.5" fill="none" />
    <circle cx="152" cy="16" r="19" fill="none" stroke="url(#nara-gold)" strokeWidth="9" />
    <circle cx="152" cy="16" r="14" fill="none" stroke={GOLD_DARK} strokeWidth="1.5" />
    <path d={dot(152, 40, 7)} fill="#2c8a57" />
    <path d="M144 48H160L164 78L158 72L152 82L146 72L140 78Z" fill={CRIMSON} stroke={GOLD} strokeWidth="2" />
  </>
);

const Features = () => (
  <>
    {/* Cheek with painted spiral */}
    <path d="M42 44C70 16 112 26 114 58C110 92 76 100 52 84C38 76 32 58 42 44Z" fill="#ffd27a" />
    <path d="M94 58A18 16 0 1 1 78 42A12 11 0 1 1 68 62A7 7 0 1 1 80 62" fill="none" stroke="#e2502c" strokeWidth="4.5" strokeLinecap="round" />
    {/* Flame brow */}
    <path d="M10 -32C22 -68 58 -88 88 -78L82 -92C104 -88 114 -80 116 -72L124 -80C130 -62 124 -46 110 -46C80 -60 46 -52 22 -22Z" fill={INK} />
    <path d="M28 -44C48 -66 76 -70 98 -62" fill="none" stroke="#ee6a2c" strokeWidth="4" strokeLinecap="round" />
    {/* Bulging eye */}
    <path d="M10 -8C28 -56 90 -60 112 -16C94 24 32 30 10 -8Z" fill={CRIMSON} />
    <path d="M15 -9C32 -49 85 -54 106 -16C90 17 35 22 15 -9Z" fill={CREAM} stroke={INK} strokeWidth="4.5" />
    <path d="M100 -16Q92 -20 86 -16M98 -10Q92 -8 87 -9M24 -12Q30 -16 36 -13" stroke="#e0566a" strokeWidth="2" fill="none" />
    <path d="M26 26Q62 40 100 18" stroke="#c5561a" strokeWidth="4" fill="none" strokeLinecap="round" />
    {/* Nose */}
    <path d="M0 12C22 12 46 32 40 52C32 66 10 60 0 62Z" fill="#d9305f" />
    <path d="M4 18Q18 18 28 30" stroke="#ff8fa8" strokeWidth="4" fill="none" strokeLinecap="round" />
    <ellipse cx="20" cy="50" rx="10" ry="6.5" fill={INK} />
    <path d="M0 -40Q12 -30 9 -12M9 -4Q16 2 18 8" stroke="#c5561a" strokeWidth="4" fill="none" strokeLinecap="round" />
    {/* Whiskers */}
    <path d={dot(50, 68, 2.4) + dot(60, 74, 2.4) + dot(48, 78, 2.4)} fill={INK} />
    <path d="M62 68Q100 62 132 74M62 76Q98 80 126 96" stroke={CREAM} strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </>
);

const Teeth = () => (
  <>
    <path d="M2 80H14V92Q8 97 2 92ZM15 81H27V92Q21 97 15 92Z" fill={CREAM} />
    <path d="M30 82L44 122L60 82Q45 88 30 82Z" fill={CREAM} />
    <path d="M56 118L48 100L42 134Q50 130 56 118Z" fill={CREAM} />
    <path d="M36 84Q42 100 44 112" stroke="#e8c58a" strokeWidth="2.5" fill="none" />
  </>
);

const Crown = () => (
  <>
    {/* Ribbons knotted behind the crown */}
    <Mirrored>
      <path d="M118 -100Q160 -120 186 -98Q176 -90 180 -74Q152 -92 122 -84Z" fill="#2f4fa8" stroke={GOLD} strokeWidth="2.5" />
    </Mirrored>
    <path
      d="M-124 -90L-140 -172L-94 -148L-80 -212L-40 -168L0 -258L40 -168L80 -212L94 -148L140 -172L124 -90C80 -126 -80 -126 -124 -90Z"
      fill="url(#nara-gold)"
      stroke={GOLD_DARK}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    {/* Repousse filigree in each leaf */}
    <path
      d="M0 -238Q-22 -192 0 -158Q22 -192 0 -238M-80 -196Q-94 -166 -76 -140Q-58 -160 -80 -196M80 -196Q94 -166 76 -140Q58 -160 80 -196M-130 -158Q-128 -132 -112 -122M130 -158Q128 -132 112 -122M-44 -156Q-32 -146 -36 -130M44 -156Q32 -146 36 -130M-20 -142Q0 -126 20 -142"
      fill="none"
      stroke={GOLD_DARK}
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path d="M0 -222L13 -190L0 -168L-13 -190Z" fill="#d9305f" stroke={CREAM} strokeWidth="2.5" />
    <path d={dot(-78, -166, 9.5) + dot(78, -166, 9.5)} fill="#3a52c4" />
    <path d={dot(-117, -142, 7) + dot(117, -142, 7)} fill="#2c8a57" />
    <path d={dot(-81, -169, 2.5) + dot(75, -169, 2.5) + dot(-119, -144, 2) + dot(115, -144, 2) + dot(-3, -196, 3)} fill="#fff" />
    <path d={dot(0, -262, 7) + dot(-80, -216, 5.5) + dot(80, -216, 5.5) + dot(-141, -175, 5) + dot(141, -175, 5)} fill={GOLD_LIGHT} stroke={GOLD_DARK} strokeWidth="2" />
    {/* Jewelled band */}
    <path d="M-120 -100C-78 -134 78 -134 120 -100" fill="none" stroke="#8c1c38" strokeWidth="15" />
    <path d="M-120 -100C-78 -134 78 -134 120 -100" fill="none" stroke={GOLD_LIGHT} strokeWidth="6" strokeDasharray="0.1 13" strokeLinecap="round" />
    <path d="M-124 -91C-80 -126 80 -126 124 -91" fill="none" stroke={GOLD_DARK} strokeWidth="3" />
  </>
);

const Mask = () => (
  <g className="nara-head">
    <Mirrored>
      <Mane radius={132} length={98} width={18} from={30} step={13} count={10} fill="#6d1230" shine="#a3223f" />
      <Mane radius={122} length={76} width={17} from={24} step={13} count={11} fill="#c5302f" shine="#ee6a2c" />
      <Mane radius={110} length={56} width={15} from={30} step={13} count={11} fill="#f0782a" shine="#ffc764" />
      <Side />
    </Mirrored>

    <path
      d="M0 -122C78 -122 132 -76 130 -8C130 38 122 74 98 112C76 148 40 172 0 172C-40 172 -76 148 -98 112C-122 74 -130 38 -130 -8C-132 -76 -78 -122 0 -122Z"
      fill="url(#nara-face)"
      stroke="#8c1c38"
      strokeWidth="6"
    />
    <Mirrored>
      <Features />
    </Mirrored>

    <g className="jatra-pupils">
      <path d={dot(60, -15, 18) + dot(-60, -15, 18)} fill={CRIMSON} />
      <path d={dot(60, -15, 13) + dot(-60, -15, 13)} fill="#ff8a1e" />
      <path d={dot(60, -15, 8.5) + dot(-60, -15, 8.5)} fill="#1a0d1c" />
      <path d={dot(54, -22, 4) + dot(-66, -22, 4)} fill="#fff" />
    </g>

    {/* Third eye over a sandal-paste tilak */}
    <path d="M-15 -108Q-18 -58 0 -40Q18 -58 15 -108" fill="none" stroke={CREAM} strokeWidth="5" />
    <path d="M0 -106C15 -90 15 -70 0 -54C-15 -70 -15 -90 0 -106Z" fill={CREAM} stroke={INK} strokeWidth="4" />
    <path d={dot(0, -80, 7.5)} fill={CRIMSON} />
    <path d={dot(0, -80, 3.5)} fill="#1a0d1c" />

    {/* Roaring mouth */}
    <path d="M-86 66C-48 88 -20 66 0 72C20 66 48 88 86 66C92 118 54 158 0 158C-54 158 -92 118 -86 66Z" fill="#d9305f" stroke={INK} strokeWidth="4" />
    <path d="M-76 76C-44 92 -20 76 0 79C20 76 44 92 76 76C78 114 46 147 0 147C-46 147 -78 114 -76 76Z" fill="#3d0613" />
    <path d="M-30 116C-20 102 20 102 30 116C32 160 24 206 0 214C-24 206 -32 160 -30 116Z" fill="#ee4c7b" stroke={CRIMSON} strokeWidth="3" />
    <path d="M0 116V194" stroke="#b3264a" strokeWidth="4" strokeLinecap="round" />
    <path d="M-16 124Q-18 160 -10 186" stroke="#ff9db4" strokeWidth="4" fill="none" strokeLinecap="round" />
    <Mirrored>
      <Teeth />
    </Mirrored>

    <Crown />
  </g>
);

const Narasimha = () => (
  <svg className="jatra-narasimha-art" viewBox="-700 -270 1400 640">
    <defs>
      <radialGradient id="nara-face" gradientUnits="userSpaceOnUse" cx="-20" cy="-30" r="330">
        <stop offset="0" stopColor="#ffb83d" />
        <stop offset="0.45" stopColor="#f28a20" />
        <stop offset="1" stopColor="#d4501c" />
      </radialGradient>
      <linearGradient id="nara-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={GOLD_LIGHT} />
        <stop offset="0.5" stopColor={GOLD} />
        <stop offset="1" stopColor="#d08a18" />
      </linearGradient>
      <linearGradient id="nara-cloth" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c81f45" />
        <stop offset="1" stopColor="#7a102e" />
      </linearGradient>
    </defs>

    {/* The mist takes everything but the musicians, see data-after in Jatra.css */}
    <g className="nara-leaves">
      <KartikFire.Glow />
      <g className="act nara-emerge">
        <g className="nara-dance">
          <Mirrored>
            <Arm />
          </Mirrored>
          <Costume />
          <Mask />
        </g>
      </g>
      <PaperPillar />
    </g>
    <Musicians />
    <g className="nara-leaves">
      <KartikPlay />
      <KartikFire />
    </g>
  </svg>
);

export default Narasimha;
