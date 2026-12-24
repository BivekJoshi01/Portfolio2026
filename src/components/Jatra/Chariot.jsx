import React from "react";

/* Rato Machhindranath's rath, side on and heading right. Bottom to top: eyed
   wheels, the dhama beam with Hayagriva Bhairava at its tip and the pulling
   ropes, the gilt shrine, then the cane spire dressed in juniper.
   Repeated ornament is merged into single paths to keep the DOM small.

   With children it can turn to face front: spire and shrine look the same from
   both sides, so only the rath-* groups move, driven by --turn in Jatra.css.
   The children stand on the balcony that comes out. */

const CX = 205;
const TOP_Y = 150;
const BASE_Y = 592;

const INK = "#1a0d1c";
const GOLD = "#ffb52e";
const GOLD_DARK = "#b06f12";
const GOLD_LIGHT = "#ffe09a";
const RED = "#d9305f";
const WINE = "#7c1a33";
const CREAM = "#fff6e6";

const range = (count) => Array.from({ length: count }, (_, i) => i);
const f = (value) => value.toFixed(1);
const halfWidth = (y) => 21 + ((y - TOP_Y) / (BASE_Y - TOP_Y)) ** 1.2 * 66;
const dot = (x, y, r) =>
  `M${f(x - r)} ${f(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

/* ---------- Spire ---------- */

// Juniper sprigs in overlapping rows, three tones
const sprigs = ["", "", ""];
for (let y = TOP_Y, row = 0; y < BASE_Y - 6; y += 11, row++) {
  const half = halfWidth(y);
  const count = Math.max(5, Math.round(half / 5));
  for (const i of range(count + 1)) {
    const t = (i / count) * 2 - 1;
    const wobble = ((i * 13 + row * 7) % 7) - 3;
    const x = CX + t * half + wobble * 0.6;
    const tipX = x + t * 14 + wobble * 0.5;
    const tipY = y + 19 + ((i * 7 + row * 5) % 8);
    sprigs[(i * 2 + row) % 3] +=
      `M${f(x - 4)} ${y}L${f(x - 5 + t * 5)} ${f(y + 9)}L${f(x - 3 + t * 6)} ${f(y + 10)}L${f(tipX)} ${f(tipY)}L${f(x + 4 + t * 7)} ${f(y + 11)}L${f(x + 6 + t * 4)} ${f(y + 9)}L${f(x + 4)} ${y}Z`;
  }
}

const BANDS = [198, 252, 306, 360, 414, 468, 522, 572];
const bandPath = (y, lift = 0) => {
  const h = halfWidth(y) + 6;
  return `M${f(CX - h)} ${y - lift}Q${CX} ${f(y + h * 0.2 - lift)} ${f(CX + h)} ${y - lift}`;
};
const pointOnBand = (y, t) => {
  const h = halfWidth(y) + 6;
  return [CX + t * h, y + h * 0.1 * (1 - t * t)];
};

const bandRopes = BANDS.map((y) => bandPath(y) + bandPath(y, 6)).join("");
const bandKnots = BANDS.flatMap((y) =>
  [-0.7, -0.35, 0, 0.35, 0.7].map((t) => {
    const [x, knotY] = pointOnBand(y, t);
    return `M${f(x - 3)} ${f(knotY - 8)}L${f(x + 3)} ${f(knotY + 2)}M${f(x + 3)} ${f(knotY - 8)}L${f(x - 3)} ${f(knotY + 2)}`;
  }),
).join("");

// Cane lashings crossing between alternate bands
const lashings = BANDS.slice(0, -1)
  .map((y, i) => {
    const next = BANDS[i + 1];
    const [ax, ay] = pointOnBand(y, -0.8);
    const [bx, by] = pointOnBand(next, 0.8);
    const [cx, cy] = pointOnBand(y, 0.8);
    const [dx, dy] = pointOnBand(next, -0.8);
    return `M${f(ax)} ${f(ay)}L${f(bx)} ${f(by)}M${f(cx)} ${f(cy)}L${f(dx)} ${f(dy)}`;
  })
  .join("");

// Marigold swags hung from every second band
const marigolds = ["", ""];
BANDS.filter((_, i) => i % 2 === 1).forEach((y) => {
  const swags = y > 400 ? 3 : 2;
  range(swags).forEach((s) => {
    const from = -0.86 + (s * 1.72) / swags;
    range(9).forEach((i) => {
      const u = i / 8;
      const [x, beadY] = pointOnBand(y, from + (u * 1.72) / swags);
      marigolds[i % 2] += dot(x, beadY + 4 + Math.sin(u * Math.PI) * 17, 3.4);
    });
  });
});

// Small triangular flags planted down both sides
const sideFlags = ["", ""];
[180, 234, 288, 342, 396, 450, 504].forEach((y, i) => {
  [-1, 1].forEach((side) => {
    const x = CX + side * (halfWidth(y) + 3);
    sideFlags[(i + (side + 1) / 2) % 2] +=
      `M${f(x)} ${y - 17}L${f(x + side * 25)} ${y - 9}L${f(x)} ${y - 1}Z`;
  });
});
const flagPoles = [180, 234, 288, 342, 396, 450, 504]
  .flatMap((y) =>
    [-1, 1].map((side) => {
      const x = CX + side * (halfWidth(y) + 3);
      return `M${f(x)} ${y - 21}V${y + 8}`;
    }),
  )
  .join("");

const Spire = () => (
  <g className="jatra-spire">
    {/* Guy ropes that steady the real tower */}
    <path d="M205 128L96 592M205 128L314 592" stroke="#e8cf9c" strokeWidth="1.6" opacity="0.7" />

    <path d={`M${CX - 21} ${TOP_Y}L${CX - 87} ${BASE_Y + 6}H${CX + 87}L${CX + 21} ${TOP_Y}Z`} fill="#123527" />
    <path d={sprigs[0]} fill="#1f5a3b" />
    <path d={sprigs[1]} fill="#2f7a4c" />
    <path d={sprigs[2]} fill="#4f9d5c" />
    {/* Light from the left, shade on the right */}
    <path
      d={`M${CX - 23} ${TOP_Y}L${CX - 92} ${BASE_Y + 6}H${CX + 92}L${CX + 23} ${TOP_Y}Z`}
      fill="url(#rath-round)"
    />

    <path d={lashings} stroke="#c79a55" strokeWidth="2" opacity="0.55" />
    <path d={bandRopes} fill="none" stroke="#e0b46a" strokeWidth="4" />
    <path d={bandKnots} stroke="#7a4d1c" strokeWidth="2" />
    <path d={flagPoles} stroke={GOLD_DARK} strokeWidth="2" />
    <path d={sideFlags[0]} fill={RED} />
    <path d={sideFlags[1]} fill={CREAM} />

    {/* Long cloth streamers falling from the finial */}
    <path d="M197 152C186 262 214 372 178 590L190 592C222 380 196 262 205 152Z" fill={RED} />
    <path d="M206 152C222 270 198 392 226 592L236 590C212 392 232 270 214 152Z" fill={CREAM} />
    <path d="M200 200L204 201M199 300L207 302M192 440L203 442" stroke={GOLD} strokeWidth="3" />

    <path d={marigolds[0]} fill="#ff8a1e" />
    <path d={marigolds[1]} fill="#ffc83d" />

    {/* Finial: gilt disc, small seated Vajrasattva, tiered parasol, gajur */}
    <path d="M178 150H232L226 162H184Z" fill="url(#rath-gold)" />
    <ellipse cx={CX} cy="148" rx="37" ry="9" fill="url(#rath-gold)" stroke={GOLD_DARK} strokeWidth="2" />
    <path d={range(9).map((i) => `M${173 + i * 8} 152v7`).join("")} stroke={GOLD_LIGHT} strokeWidth="2.5" />
    <path d="M188 142Q190 131 199 130L205 126L211 130Q220 131 222 142Z" fill={GOLD} stroke={GOLD_DARK} strokeWidth="1.5" />
    <circle cx={CX} cy="120" r="7" fill={GOLD} stroke={GOLD_DARK} strokeWidth="1.5" />
    <path d="M198 116L200 108L205 112L210 108L212 116Z" fill={RED} />
    <path d="M203 40H207V108H203Z" fill={GOLD_DARK} />
    <path d="M176 104Q205 74 234 104Z" fill={RED} stroke={GOLD} strokeWidth="2.5" />
    <path d={range(8).map((i) => `M${176 + i * 7.25} 104h7.25l-3.6 9Z`).join("")} fill={GOLD} />
    <path d="M186 80Q205 58 224 80Z" fill={CREAM} stroke={GOLD} strokeWidth="2" />
    <path d="M194 61Q205 46 216 61Z" fill={RED} stroke={GOLD} strokeWidth="2" />
    <path d="M205 2Q213 18 209 24Q218 32 209 41H201Q192 32 201 24Q197 18 205 2Z" fill="url(#rath-gold)" stroke={GOLD_DARK} strokeWidth="1.5" />
    <path className="jatra-streamer" d="M208 44C240 50 250 74 292 68C264 90 238 78 208 64Z" fill={RED} />
    <path className="jatra-streamer" d="M208 66C236 74 248 92 278 90C254 106 232 98 208 84Z" fill={CREAM} />
  </g>
);

/* ---------- Shrine ---------- */

const SideWindow = ({ x }) => (
  <g transform={`translate(${x} 690)`}>
    <path d="M-15 -30H15L19 -36H-19ZM-15 28H15L19 35H-19Z" fill={GOLD} />
    <rect x="-15" y="-30" width="30" height="58" fill="#3a0f1e" stroke={GOLD} strokeWidth="3" />
    <path
      d="M-13 -20L13 6M-13 -6L13 20M-13 8L5 26M-3 -28L13 -12M13 -20L-13 6M13 -6L-13 20M13 8L-5 26M3 -28L-13 -12"
      stroke={GOLD}
      strokeWidth="2"
    />
  </g>
);

const roof = (left, right, topLeft, topRight, top, bottom) => (
  <>
    <path
      d={`M${left - 9} ${bottom - 9}L${left} ${bottom}H${right}L${right + 9} ${bottom - 9}L${topRight} ${top}H${topLeft}Z`}
      fill="url(#rath-gold)"
      stroke={GOLD_DARK}
      strokeWidth="2"
    />
    <path
      d={range(17)
        .map((i) => {
          const u = (i + 1) / 18;
          return `M${f(topLeft + (topRight - topLeft) * u)} ${top + 2}L${f(left + (right - left) * u)} ${bottom - 2}`;
        })
        .join("")}
      stroke={GOLD_DARK}
      strokeWidth="1.6"
      opacity="0.75"
    />
  </>
);

// Hanging bells along the eaves: cup plus clapper
const bells = range(12)
  .map((i) => {
    const x = 78 + i * 23;
    return `M${x} 653v5M${x - 4} 667Q${x - 4} 658 ${x} 658Q${x + 4} 658 ${x + 4} 667ZM${x} 667v3`;
  })
  .join("");

const Shrine = () => (
  <>
    <path d="M98 648H312V795H98Z" fill="#8c1c38" />
    {/* Repousse studs on the red panels */}
    <path
      d={[660, 730, 742, 754, 766, 778]
        .flatMap((y) => [130, 141, 269, 280].map((x) => dot(x, y, 2)))
        .join("")}
      fill={GOLD}
    />
    <SideWindow x={135} />
    <SideWindow x={275} />

    {/* Sanctum */}
    <path d="M158 795V702Q205 640 252 702V795Z" fill="#2a0b1c" />
    <path d="M158 795V702Q205 640 252 702V795Z" fill="url(#rath-lamp)" />
    <path d="M168 700Q176 726 164 748M242 700Q234 726 246 748" stroke={RED} strokeWidth="6" fill="none" />

    {/* Machhindranath, the red god */}
    <path d="M166 795Q168 757 205 753Q242 757 244 795Z" fill={GOLD} />
    <path d="M172 795Q184 766 205 780Q226 766 238 795Z" fill={RED} />
    <path d="M184 762Q205 790 226 762M178 772Q205 808 232 772" stroke="#ff8a1e" strokeWidth="4" strokeDasharray="0.1 5.5" strokeLinecap="round" fill="none" />
    <circle cx="205" cy="732" r="27" fill="#e0263f" />
    <path d="M178 733q-8 8 0 16M232 733q8 8 0 16" stroke={GOLD} strokeWidth="4" fill="none" />
    <path d="M178 720L182 693L193 706L205 682L217 706L228 693L232 720Q205 708 178 720Z" fill="url(#rath-gold)" stroke={GOLD_DARK} strokeWidth="1.5" />
    <path d={dot(205, 703, 3.4) + dot(191, 711, 2.2) + dot(219, 711, 2.2)} fill={RED} />
    <path d="M183 731Q193 721 202 732Q192 739 183 731ZM208 732Q217 721 227 731Q218 739 208 732Z" fill="#fff" />
    <path d={dot(193, 731, 3.2) + dot(217, 731, 3.2)} fill={INK} />
    <path d="M183 725Q193 717 202 726M208 726Q217 717 227 725" stroke={INK} strokeWidth="1.8" fill="none" />
    <path d="M205 733L202 741H208M198 748Q205 752 212 748" stroke="#5c0c1c" strokeWidth="2" fill="none" />
    <path d="M205 712v8" stroke={GOLD} strokeWidth="3" />

    {/* Door frame and toran with a kirtimukha at the crown */}
    <path d="M158 795V702Q205 640 252 702V795" fill="none" stroke="url(#rath-gold)" strokeWidth="9" />
    <path d="M158 795V702Q205 640 252 702V795" fill="none" stroke={GOLD_DARK} strokeWidth="2" strokeDasharray="3 5" />
    <path d="M150 706Q152 668 205 655Q258 668 260 706L268 700Q264 654 205 646Q146 654 142 700Z" fill="url(#rath-gold)" stroke={GOLD_DARK} strokeWidth="1.5" />
    <circle cx="205" cy="661" r="11" fill={GOLD} stroke={GOLD_DARK} strokeWidth="2" />
    <path d="M196 653Q188 648 190 639Q195 646 202 650ZM214 653Q222 648 220 639Q215 646 208 650Z" fill={GOLD_LIGHT} stroke={GOLD_DARK} strokeWidth="1.2" />
    <path d={dot(200.5, 659, 2.6) + dot(209.5, 659, 2.6)} fill="#fff" />
    <path d={dot(201, 659.5, 1.3) + dot(209, 659.5, 1.3)} fill={INK} />
    <path d="M196 654L203 657M214 654L207 657" stroke={INK} strokeWidth="1.8" />
    <path d="M197 665H213L209 671H201Z" fill="#7c0f28" />
    <path d="M199 665l1.5 4l1.5 -4ZM208 665l1.5 4l1.5 -4Z" fill="#fff" />

    {/* Carved pillars */}
    {[108, 302].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <path d="M-8 660H8V795H-8Z" fill="url(#rath-gold)" stroke={GOLD_DARK} strokeWidth="1.5" />
        <path d="M-12 652H12L8 662H-8ZM-12 795H12L8 784H-8ZM-10 716H10V724H-10Z" fill={GOLD_LIGHT} stroke={GOLD_DARK} strokeWidth="1.5" />
        <path d="M0 668L5 678L0 688L-5 678ZM0 690L5 700L0 710L-5 700ZM0 730L5 740L0 750L-5 740ZM0 754L5 764L0 774L-5 764Z" fill={RED} />
      </g>
    ))}

    {/* Two gilt roofs, fringe and bells */}
    <path d="M118 594H292V612H118Z" fill="#8c1c38" />
    {roof(72, 338, 112, 298, 610, 640)}
    {roof(98, 312, 126, 284, 580, 600)}
    <path d={range(12).map((i) => `M${72 + i * 22.17} 640h22.17l-11 15Z`).join("")} fill={RED} />
    <path d={range(11).map((i) => `M${83 + i * 22.17} 640h22.17l-11 10Z`).join("")} fill={CREAM} />
    <path d={bells} fill={GOLD} stroke={GOLD_DARK} strokeWidth="1.5" />
    {/* Birds perched on the eave corners */}
    <path d="M58 630q-12 -4 -14 -15q8 2 14 9q0 -10 8 -12l5 4l-5 2q2 9 -2 14ZM352 630q12 -4 14 -15q-8 2 -14 9q0 -10 -8 -12l-5 4l5 2q-2 9 2 14Z" fill={GOLD_LIGHT} stroke={GOLD_DARK} strokeWidth="1.5" />
  </>
);

/* ---------- Riders, beam, wheels ---------- */

// Drawn from the feet up, 0,0 at the soles
const Rider = ({ x, y, coat, cap, reach }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-7 0L-5 -26H5L8 0H3L0 -17L-3 0Z" fill="#e9dcc4" />
    <path d="M-9 -24L-7 -50Q0 -55 7 -50L9 -24Z" fill={coat} />
    <path d="M-9 -30H9V-25H-9Z" fill={CREAM} />
    <path d={reach} stroke={coat} strokeWidth="5" strokeLinecap="round" fill="none" />
    <circle cy="-60" r="7.5" fill="#c98a5a" />
    <path d="M-8 -62L-6 -73L7 -70L8 -62Z" fill={cap} />
    <path d="M-6 -65l3 -4l3 4l3 -4l3 4" stroke={CREAM} strokeWidth="1.2" fill="none" />
  </g>
);

const petals = range(26)
  .map((i) => `M${64 + i * 11} 812q0 -13 5.5 -13q5.5 0 5.5 13Z`)
  .join("");

const Beam = () => (
  <g className="rath-beam">
    {/* Pulling ropes, running forward into the crowd */}
    <path
      d="M474 814C560 866 680 920 860 972M458 830C550 886 670 940 840 990"
      stroke="#e0b46a"
      strokeWidth="5"
      fill="none"
    />
    <path
      d="M474 814C560 866 680 920 860 972M458 830C550 886 670 940 840 990"
      stroke="#7a4d1c"
      strokeWidth="5"
      strokeDasharray="2 7"
      fill="none"
    />

    <path
      d="M34 812H350C410 812 446 808 462 782L492 790C478 836 430 850 350 850H34Z"
      fill="url(#rath-wood)"
      stroke="#3c1614"
      strokeWidth="2"
    />
    {/* Painted naga scales along the beam */}
    <path
      d={range(30).map((i) => `M${44 + i * 11} 836q5.5 -13 11 0`).join("")}
      stroke={GOLD}
      strokeWidth="2.2"
      fill="none"
    />
    <path d="M40 842H352C418 842 460 832 481 794M40 820H352C410 820 450 814 468 788" stroke={GOLD_DARK} strokeWidth="2.5" fill="none" />
    <path d="M388 813l4 34M414 809l9 33M438 799l15 30" stroke="#e0b46a" strokeWidth="6" />
  </g>
);

// Lotus plinth under the shrine
const Plinth = () => (
  <>
    <path d="M56 795H354V812H56Z" fill={GOLD_DARK} />
    <path d={petals} fill={GOLD} stroke={GOLD_LIGHT} strokeWidth="1" />
    <path d="M52 791H358V798H52Z" fill="url(#rath-gold)" />
  </>
);

const Bhairava = () => (
  <g transform="translate(486 752)">
    <path d="M-38 14Q-52 -10 -40 -28L-34 -16L-33 -46L-19 -32L-13 -60L0 -40L13 -60L19 -32L33 -46L34 -16L40 -28Q52 -10 38 14Z" fill={RED} />
    <path d="M-32 -8L-29 -38L-15 -25L0 -50L15 -25L29 -38L32 -8Z" fill="url(#rath-gold)" stroke={GOLD_DARK} strokeWidth="2" />
    {/* Skulls on the crown */}
    <path d={dot(0, -28, 5) + dot(-19, -21, 4) + dot(19, -21, 4)} fill={CREAM} />
    <path d={[-19, 0, 19].map((x) => dot(x - 1.7, x ? -21 : -28, 1.1) + dot(x + 1.7, x ? -21 : -28, 1.1)).join("")} fill={INK} />
    <circle cy="4" r="33" fill={GOLD_DARK} />
    <circle cy="4" r="29" fill="url(#rath-gold)" />
    <path d="M-25 -9Q-12 -20 -2 -6M25 -9Q12 -20 2 -6" stroke={INK} strokeWidth="4" fill="none" />
    <path d="M-23 0Q-12 -12 -2 1Q-12 9 -23 0ZM2 1Q12 -12 23 0Q12 9 2 1Z" fill="#fff" stroke={INK} strokeWidth="1.5" />
    <path d={dot(-12, 0, 3.6) + dot(12, 0, 3.6)} fill="#a3122f" />
    <path d="M0 -17q4 5 0 10q-4 -5 0 -10Z" fill="#fff" stroke={INK} strokeWidth="1.2" />
    <path d="M-6 11Q0 5 6 11Q0 15 -6 11Z" fill="#a3122f" />
    <path d="M-18 15Q0 21 18 15Q13 32 0 32Q-13 32 -18 15Z" fill="#7c0f28" stroke={INK} strokeWidth="1.5" />
    <path d="M-12 18L-8 27L-4 19ZM12 18L8 27L4 19Z" fill="#fff" />
    <path d="M-34 6v14M34 6v14" stroke={GOLD_LIGHT} strokeWidth="4" />
    <path d={dot(-34, 24, 5) + dot(34, 24, 5)} fill={GOLD} />
  </g>
);

const Wheel = ({ x }) => (
  <g transform={`translate(${x} 898)`}>
    <g className="jatra-wheel">
      <circle r="80" fill="#2f0f18" />
      <circle r="76" fill="#5b2a1e" />
      {/* Iron studs on the tyre */}
      <circle r="77" fill="none" stroke="#c9b48c" strokeWidth="4" strokeDasharray="0.1 20.06" strokeLinecap="round" />
      <circle r="70" fill="#b3264a" />
      <circle r="65" fill="none" stroke={GOLD} strokeWidth="5" strokeDasharray="10 7.01" />
      <circle r="60" fill={WINE} stroke={GOLD} strokeWidth="2" />
      {/* Three planks, as the real wheels are joined */}
      <path d="M0 -60V-20M52 30L17 10M-52 30L-17 10" stroke="#4a1020" strokeWidth="3" />
      {[60, 180, 300].map((angle) => (
        <g key={angle} transform={`rotate(${angle}) translate(0 -38)`}>
          <path d="M-29 -4Q0 -30 29 -4" fill="none" stroke={GOLD} strokeWidth="3" />
          <path d="M-26 3Q0 -20 26 3Q0 17 -26 3Z" fill={CREAM} stroke={INK} strokeWidth="3" />
          <circle cy="0" r="8.5" fill="#2f63b8" />
          <circle cy="0" r="4.6" fill={INK} />
          <circle cx="-2" cy="-3" r="1.7" fill="#fff" />
        </g>
      ))}
      <path
        d={range(8).map((i) => {
          const a = (i * Math.PI) / 4;
          return `M0 0L${f(Math.cos(a - 0.3) * 17)} ${f(Math.sin(a - 0.3) * 17)}L${f(Math.cos(a) * 24)} ${f(Math.sin(a) * 24)}L${f(Math.cos(a + 0.3) * 17)} ${f(Math.sin(a + 0.3) * 17)}Z`;
        }).join("")}
        fill={GOLD}
      />
      <circle r="13" fill={GOLD_DARK} stroke={GOLD_LIGHT} strokeWidth="2" />
      <path d="M-6 0H6M0 -6V6" stroke={INK} strokeWidth="3" />
    </g>
    {/* Fixed shade, so the light does not turn with the wheel */}
    <circle r="80" fill="url(#rath-wheel-shade)" />
  </g>
);

// Seen from the front: wheels edge-on, the axle, and the ropes coming forward
const FrontWheels = () => (
  <g className="rath-front">
    <path d="M55 880H355V912H55Z" fill="url(#rath-wood)" stroke="#3c1614" strokeWidth="2" />
    {[55, 355].map((x) => (
      <g key={x} transform={`translate(${x} 898)`}>
        <rect x="-25" y="-80" width="50" height="160" rx="13" fill="#5b2a1e" stroke="#2f0f18" strokeWidth="4" />
        <path d="M-9 -78V78M9 -78V78" stroke="#2f0f18" strokeWidth="2.5" />
        <path
          d={range(8).flatMap((i) => [-17, 0, 17].map((dx) => dot(dx, -64 + i * 18.3, 2.4))).join("")}
          fill="#c9b48c"
        />
      </g>
    ))}
    <path d="M186 880Q168 940 120 1000M224 880Q242 940 290 1000" stroke="#e0b46a" strokeWidth="9" fill="none" />
    <path d="M186 880Q168 940 120 1000M224 880Q242 940 290 1000" stroke="#7a4d1c" strokeWidth="9" strokeDasharray="3 8" fill="none" />
  </g>
);

const garland = ["", ""];
range(61).forEach((i) => {
  const sag = Math.abs(Math.sin((i / 60) * Math.PI * 6)) * 17;
  garland[i % 3 ? 0 : 1] += dot(-28 + i * 7.77, 808 + sag, 4.6);
});

const Balcony = () => (
  <g className="rath-front">
    <path d="M-28 800H438V842H-28Z" fill="#4a1c1c" stroke="#2a0f14" strokeWidth="2" />
    <path d={range(15).map((i) => `M${-2 + i * 29.6} 812l7 11l-7 11l-7 -11Z`).join("")} fill={RED} />
    <path d="M-36 793H446V804H-36ZM-32 838H442V846H-32Z" fill="url(#rath-gold)" stroke={GOLD_DARK} strokeWidth="1.5" />
    <path d={garland[0]} fill="#f5a623" />
    <path d={garland[1]} fill="#e2701c" />
  </g>
);

// --dx is how far a part stands from the middle of the chariot
const off = (x) => ({ "--dx": `${x - CX}px`, transformOrigin: `${x}px 898px` });

const Chariot = ({ children }) => (
  <svg className="jatra-chariot-art" viewBox="-20 0 540 985">
    <defs>
      <linearGradient id="rath-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={GOLD_LIGHT} />
        <stop offset="0.45" stopColor={GOLD} />
        <stop offset="1" stopColor="#d98d18" />
      </linearGradient>
      <linearGradient id="rath-wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8a3b2b" />
        <stop offset="1" stopColor="#54201c" />
      </linearGradient>
      <linearGradient id="rath-round">
        <stop offset="0" stopColor="#ffe09a" stopOpacity="0.16" />
        <stop offset="0.45" stopColor="#06140f" stopOpacity="0" />
        <stop offset="1" stopColor="#06140f" stopOpacity="0.6" />
      </linearGradient>
      <radialGradient id="rath-lamp" cx="0.5" cy="0.6" r="0.6">
        <stop offset="0" stopColor="#ff9a3d" stopOpacity="0.75" />
        <stop offset="1" stopColor="#ff9a3d" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="rath-wheel-shade" x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0.3" stopColor="#12040c" stopOpacity="0" />
        <stop offset="1" stopColor="#12040c" stopOpacity="0.5" />
      </linearGradient>
    </defs>

    <Spire />
    <Shrine />
    {children && <FrontWheels />}
    <Beam />
    <Plinth />
    <g className="rath-rider" style={off(74)}>
      <Rider x={74} y={793} coat="#2f63b8" cap={RED} reach="M6 -46L20 -58" />
    </g>
    <g className="rath-rider" style={off(336)}>
      <Rider x={336} y={793} coat={CREAM} cap="#3f8a57" reach="M-6 -46L-20 -60M6 -46L20 -34" />
    </g>
    <g className="rath-rider" style={off(400)}>
      <Rider x={400} y={813} coat={RED} cap={GOLD} reach="M6 -46L24 -66M-6 -46L-16 -32" />
    </g>
    {[108, 300].map((x) => (
      <g key={x} className="rath-side-wheel" style={{ ...off(x), "--out": x < CX ? "-53px" : "55px" }}>
        <Wheel x={x} />
      </g>
    ))}
    {children && <Balcony />}
    <g className="rath-mask">
      <Bhairava />
    </g>
    {children}
  </svg>
);

export default Chariot;
