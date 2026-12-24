import React from "react";

/* Patan's landmarks, left to right: Vishwanath, Krishna Mandir with its Garuda
   pillar, Yoganarendra Malla's column, Bhimsen, the Taleju bell, the palace with
   Degutale and the Golden Window, Taleju, Kumbheshwar (five roofs), Mahabouddha,
   Hiranya Varna Mahavihar, Rato Machhindranath's temple, an Ashoka stupa,
   Chyasin Dega and Char Narayan.

   Every building writes into the same few tone layers, so the whole skyline is
   a dozen paths however much detail it carries. Tones come from Jatra.css; stone
   buildings have their own, which differ from brick only by day. */

export const SKYLINE_WIDTH = 3600;
const BASE = 400;

// In painting order
const TONES = [
  "body", "stone-body", "shade", "stone-shade", "roof", "stone-roof",
  "hollow", "gold", "inlay", "glow", "line",
];
const layers = Object.fromEntries(TONES.map((tone) => [tone, ""]));
let stone = false;
const add = (tone, d) => {
  layers[stone && `stone-${tone}` in layers ? `stone-${tone}` : tone] += d;
};
const inStone = (build, x) => {
  stone = true;
  build(x);
  stone = false;
};

const n = (value) => +value.toFixed(1);
const range = (count) => Array.from({ length: count }, (_, i) => i);
const spread = (count, half) =>
  range(count).map((i) => (count === 1 ? 0 : -half + (i * 2 * half) / (count - 1)));
// Rectangle centred on x, standing on y
const box = (x, y, half, h) => `M${n(x - half)} ${n(y)}v${n(-h)}h${n(half * 2)}v${n(h)}Z`;
const arch = (x, y, r, h) =>
  `M${n(x - r)} ${n(y)}v${n(r - h)}a${n(r)} ${n(r)} 0 0 1 ${n(r * 2)} 0v${n(h - r)}Z`;
const hline = (x, y, half) => `M${n(x - half)} ${n(y)}h${n(half * 2)}`;
const vline = (x, y, h) => `M${n(x)} ${n(y)}v${n(-h)}`;

/* ---------- Parts ---------- */

const plinth = (x, half, steps, y = BASE, step = 11) => {
  range(steps).forEach((i) => {
    const h = half - i * 13;
    add("body", box(x, y - i * step, h, step));
    add("line", hline(x, y - (i + 1) * step, h));
    add("shade", box(x, y - i * step, h, 3));
  });
  return y - steps * step;
};

const gajur = (x, y, s = 1) =>
  add(
    "gold",
    `M${n(x - 7 * s)} ${n(y + 1)}q0 ${n(-5 * s)} ${n(4 * s)} ${n(-6 * s)}q${n(-4 * s)} ${n(-6 * s)} ${n(1 * s)} ${n(-10 * s)}l${n(2 * s)} ${n(-14 * s)}l${n(2 * s)} ${n(14 * s)}q${n(5 * s)} ${n(4 * s)} ${n(1 * s)} ${n(10 * s)}q${n(4 * s)} ${n(1 * s)} ${n(4 * s)} ${n(6 * s)}Z`,
  );

// Seated guardian facing `dir`
const lion = (x, y, dir, s = 1) => {
  const p = (dx, dy) => `${n(x + dx * dir * s)} ${n(y - dy * s)}`;
  add("body", box(x, y, 9 * s, 6 * s));
  add("line", hline(x, y - 6 * s, 9 * s));
  add(
    "roof",
    `M${p(-7, 6)}Q${p(-10, 17)} ${p(-1, 22)}Q${p(-3, 31)} ${p(4, 31)}Q${p(10, 30)} ${p(9, 24)}L${p(5, 21)}L${p(7, 6)}Z`,
  );
};

const latticeWindow = (x, y, half, h) => {
  add("hollow", box(x, y, half, h));
  add("line", `${box(x, y, half, h)}${hline(x, y - h - 2, half + 4)}${hline(x, y + 2, half + 3)}`);
  range(3).forEach((i) => {
    const at = -half + ((i + 1) * half) / 2;
    add("line", vline(x + at, y, h));
  });
  add("line", hline(x, y - h / 2, half));
};

const door = (x, y, half, h) => {
  add("glow", arch(x, y, half, h));
  add("line", `${arch(x, y, half + 3, h + 3)}M${n(x - half - 9)} ${n(y - h - 2)}Q${n(x)} ${n(y - h - 14)} ${n(x + half + 9)} ${n(y - h - 2)}`);
};

// Tiled roof with upturned eaves; `top` is the half width it narrows to
const tiledRoof = (x, y, eave, top, rise, tone = "roof") => {
  add(
    tone,
    `M${n(x - eave - 6)} ${n(y - 7)}L${n(x - eave + 2)} ${n(y)}H${n(x + eave - 2)}L${n(x + eave + 6)} ${n(y - 7)}L${n(x + eave - 9)} ${n(y - 6)}L${n(x + top)} ${n(y - rise)}H${n(x - top)}L${n(x - eave + 9)} ${n(y - 6)}Z`,
  );
  const ribs = Math.round(eave / 6);
  spread(ribs, 1).forEach((t) => {
    add("line", `M${n(x + t * top)} ${n(y - rise + 1)}L${n(x + t * (eave - 8))} ${n(y - 6)}`);
  });
  add("line", `${hline(x, y - 4, eave - 5)}${hline(x, y - rise, top)}`);
  // Wind bells under the eaves
  spread(Math.max(3, Math.round(eave / 13)), eave - 4).forEach((dx) => {
    add("gold", `M${n(x + dx - 1.6)} ${n(y + 5)}l1.6 -5l1.6 5Z`);
  });
};

const pagoda = ({ x, w, tiers, shrink = 0.74, y = BASE, gilt = false, storey = 0.3, opening = true }) => {
  let width = w;
  let floor = y;
  range(tiers).forEach((i) => {
    const wall = width * 0.42;
    const h = width * storey + (i === 0 ? w * 0.08 : 0);
    const eave = width * 0.84;
    const last = i === tiers - 1;
    const next = width * shrink * 0.42;
    const top = last ? width * 0.07 : next + 3;
    const rise = last ? width * 0.42 : width * 0.25;

    add("body", box(x, floor, wall, h));
    add("shade", box(x + wall * 0.72, floor, wall * 0.28, h));
    add("shade", box(x, floor - h + h * 0.24, wall, h * 0.24));

    if (i === 0) {
      // Pillared ambulatory around the sanctum
      spread(6, wall - 3).forEach((dx) => add("line", vline(x + dx, floor, h * 0.8)));
      add("line", hline(x, floor - h * 0.8, wall));
      if (opening) door(x, floor, wall * 0.17, h * 0.58);
    } else if (wall > 12) {
      latticeWindow(x, floor - h * 0.24, wall * 0.26, h * 0.38);
    }

    // Tunala: carved struts carrying the eaves
    spread(Math.max(4, Math.round(wall / 7)), 1).forEach((t) => {
      add("line", `M${n(x + t * wall)} ${n(floor - h * 0.62)}L${n(x + t * (eave - 10))} ${n(floor - h + 3)}`);
    });

    floor -= h;
    tiledRoof(x, floor + 2, eave, top, rise, gilt && last ? "gold" : "roof");
    floor -= rise - 2;
    width *= shrink;
  });
  gajur(x, floor, w / 130);
  return floor;
};

// Stone kiosk with a pointed dome, as ringed around Krishna Mandir
const kiosk = (x, y, s) => {
  add("body", box(x, y, 13 * s, 22 * s));
  add("hollow", arch(x, y, 5.5 * s, 17 * s));
  add("line", vline(x - 11 * s, y, 20 * s) + vline(x + 11 * s, y, 20 * s) + hline(x, y - 22 * s, 16 * s));
  add(
    "roof",
    `M${n(x - 15 * s)} ${n(y - 22 * s)}C${n(x - 14 * s)} ${n(y - 38 * s)} ${n(x - 4 * s)} ${n(y - 42 * s)} ${n(x)} ${n(y - 54 * s)}C${n(x + 4 * s)} ${n(y - 42 * s)} ${n(x + 14 * s)} ${n(y - 38 * s)} ${n(x + 15 * s)} ${n(y - 22 * s)}Z`,
  );
  add("line", `M${n(x)} ${n(y - 23 * s)}V${n(y - 50 * s)}${hline(x, y - 29 * s, 12 * s)}`);
  add("gold", `M${n(x - 1.6 * s)} ${n(y - 52 * s)}l${n(1.6 * s)} ${n(-10 * s)}l${n(1.6 * s)} ${n(10 * s)}Z`);
};

// Curved stone tower: ribs, courses, amalaka disc, gilt finial
const taper = (t) => 1 - 0.78 * t ** 1.9;
const shikhara = (x, y, half, h, niches = false) => {
  const side = (dir, k = 1) =>
    range(13).map((i) => {
      const t = i / 12;
      return `${n(x + dir * half * k * taper(t))} ${n(y - h * t)}`;
    });
  add("body", `M${side(-1).join("L")}L${side(1).reverse().join("L")}Z`);
  add("shade", `M${side(1, 0.5).join("L")}L${side(1).reverse().join("L")}Z`);
  [-1, -0.5, 0.5, 1].forEach((k) => add("line", `M${side(Math.sign(k), Math.abs(k)).join("L")}`));
  const courses = Math.round(h / 13);
  range(courses).forEach((i) => {
    const t = (i + 0.3) / courses;
    const reach = half * taper(t);
    const at = y - h * t;
    add("line", hline(x, at, reach));
    if (niches) {
      // Mahabouddha: a Buddha in every brick
      const count = Math.max(2, Math.round(reach / 5));
      spread(count, reach - 5).forEach((dx) => add("hollow", arch(x + dx, at - 1.5, 2.4, 8)));
    }
  });
  const cap = half * 0.36;
  add("roof", box(x, y - h, cap, 5) + box(x, y - h - 5, cap * 0.7, 5));
  add("line", hline(x, y - h - 5, cap));
  gajur(x, y - h - 10, half / 42);
};

const pillar = (x, y, h) => {
  plinth(x, 24, 2, y, 7);
  add("body", box(x, y - 14, 5, h));
  add("shade", box(x + 3, y - 14, 2, h));
  range(4).forEach((i) => add("line", hline(x, y - 24 - (i * h) / 5, 5)));
  add("roof", `M${x - 6} ${y - 14 - h}L${x - 16} ${y - 24 - h}H${x + 16}L${x + 6} ${y - 14 - h}Z`);
  add("line", hline(x, y - 24 - h, 16));
  return y - 24 - h;
};

/* ---------- Buildings ---------- */

const vishwanath = (x) => {
  const floor = plinth(x, 104, 3);
  pagoda({ x, w: 146, tiers: 2, y: floor, shrink: 0.7 });
  // The pair of stone elephants with riders
  [-1, 1].forEach((side) => {
    const ex = x + side * 88;
    const p = (dx, dy) => `${n(ex + dx * side)} ${n(BASE - 11 - dy)}`;
    add("roof", `M${p(-14, 0)}L${p(-15, 16)}Q${p(-8, 27)} ${p(4, 24)}Q${p(14, 26)} ${p(16, 15)}L${p(18, 2)}L${p(14, 2)}L${p(12, 12)}L${p(8, 12)}V${n(BASE - 11)}L${p(2, 0)}L${p(1, 8)}L${p(-6, 8)}L${p(-7, 0)}Z`);
    add("body", `M${p(-6, 24)}L${p(-3, 38)}L${p(4, 38)}L${p(4, 24)}Z`);
  });
};

const krishnaMandir = (x) => {
  let y = plinth(x, 128, 3);
  const floors = [
    { half: 98, h: 50, arches: 9, kiosks: [-82, -41, 0, 41, 82], s: 0.92 },
    { half: 68, h: 40, arches: 7, kiosks: [-54, 0, 54], s: 0.86 },
    { half: 42, h: 32, arches: 5, kiosks: [-32, 32], s: 0.72 },
  ];
  // Draw from the back up: the tower first, terraces and kiosks in front
  const top = y - 50 - 40 - 32;
  shikhara(x, top + 4, 33, 122);
  floors.forEach(({ half, h, arches, kiosks, s }) => {
    add("body", box(x, y, half, h));
    add("shade", box(x + half * 0.8, y, half * 0.2, h));
    spread(arches, half - 11).forEach((dx) => {
      add("hollow", arch(x + dx, y, 6.5, h - 13));
      add("line", arch(x + dx, y, 8.5, h - 10));
    });
    // Friezes of the Mahabharata and Ramayana above the columns
    add("line", hline(x, y - h + 7, half) + hline(x, y - h, half + 6));
    spread(Math.round(half / 5), half - 4).forEach((dx) => add("line", vline(x + dx, y - h + 6, 4)));
    y -= h;
    kiosks.forEach((dx) => kiosk(x + dx, y, s));
  });
  lion(x - 112, BASE - 11, -1, 0.8);
  lion(x + 112, BASE - 11, 1, 0.8);
};

const garudaPillar = (x) => {
  const y = pillar(x, BASE, 130);
  add("gold", `M${x - 9} ${y}q-2 -9 5 -12q-10 -2 -13 -12q9 3 13 3a5 5.5 0 1 1 8 0q4 0 13 -3q-3 10 -13 12q7 3 5 12Z`);
};

const kingColumn = (x) => {
  const y = pillar(x, BASE, 178);
  // The king at prayer under the naga's hood, a small bird on top
  add("gold", `M${x - 12} ${y}Q${x - 12} ${y - 10} ${x - 5} ${y - 12}V${y - 19}a5 5.5 0 1 1 10 0V${y - 12}Q${x + 12} ${y - 10} ${x + 12} ${y}Z`);
  add("gold", `M${x - 14} ${y - 4}Q${x - 24} ${y - 36} ${x} ${y - 42}Q${x + 24} ${y - 36} ${x + 14} ${y - 4}Q${x + 16} ${y - 32} ${x} ${y - 35}Q${x - 16} ${y - 32} ${x - 14} ${y - 4}Z`);
  add("gold", `M${x - 6} ${y - 43}q4 -7 9 -5l4 -2l-2 5q-2 4 -7 4Z`);
};

const bhimsen = (x) => {
  const floor = plinth(x, 112, 2);
  const top = pagoda({ x, w: 172, tiers: 3, y: floor, shrink: 0.71, gilt: true });
  // Gilt balcony of the upper shrine, and the metal pataka from the roof
  add("gold", box(x, floor - 66, 40, 4));
  add("gold", `M${x - 2.5} ${top + 20}h5V${floor - 66}l-2.5 6l-2.5 -6Z`);
  lion(x - 98, BASE, -1);
  lion(x + 98, BASE, 1);
};

const talejuBell = (x) => {
  const y = plinth(x, 52, 3);
  add("body", box(x - 27, y, 5, 62) + box(x + 27, y, 5, 62));
  add("line", vline(x - 27, y, 62) + vline(x + 27, y, 62));
  tiledRoof(x, y - 60, 46, 10, 24);
  gajur(x, y - 84, 0.7);
  add("gold", `M${x - 2} ${y - 60}h4v8q12 2 13 22l5 9h-40l5 -9q1 -20 13 -22Z`);
  add("line", hline(x, y - 24, 16));
};

const palace = (x) => {
  // Degutale rises behind the long front of Keshav Narayan Chowk
  add("body", box(x - 96, BASE, 44, 190));
  add("shade", box(x - 64, BASE, 12, 190));
  latticeWindow(x - 96, 238, 13, 20);
  pagoda({ x: x - 96, w: 104, tiers: 3, y: 222, shrink: 0.76, opening: false });

  const half = 196;
  const y = plinth(x, half + 6, 1);
  add("body", box(x, y, half, 122));
  add("shade", box(x, y - 112, half, 10));
  add("line", hline(x, y - 48, half) + hline(x, y - 52, half) + hline(x, y - 88, half));
  tiledRoof(x, y - 118, half + 20, half - 14, 30);
  spread(9, half - 22).forEach((dx, i) => {
    if (i !== 4) {
      latticeWindow(x + dx, y - 58, 10, 21);
      if (i % 2) latticeWindow(x + dx, y - 94, 7, 10);
      else add("hollow", box(x + dx, y - 95, 5, 8));
      if (i % 2) door(x + dx, y, 7, 30);
      else latticeWindow(x + dx, y - 15, 9, 17);
    }
  });
  // Lun Jhya, the Golden Window, over the golden gate
  add("gold", `${box(x, y - 55, 21, 36)}M${x - 27} ${y - 90}Q${x} ${y - 116} ${x + 27} ${y - 90}Z`);
  add("inlay", arch(x, y - 58, 6, 25) + arch(x - 14, y - 58, 4, 20) + arch(x + 14, y - 58, 4, 20));
  add("gold", `${box(x, y, 19, 43)}M${x - 24} ${y - 40}Q${x} ${y - 60} ${x + 24} ${y - 40}Z`);
  add("glow", arch(x, y, 9, 34));
  add("inlay", `${arch(x, y, 9, 34)}${arch(x, y, 6, 30)}`);
  lion(x - 32, y, -1, 0.85);
  lion(x + 32, y, 1, 0.85);
};

const taleju = (x) => {
  // The tallest in the square, set on a high palace block
  add("body", box(x, BASE, 84, 104));
  add("shade", box(x + 66, BASE, 18, 104));
  add("line", hline(x, BASE - 50, 84) + hline(x, BASE - 100, 90));
  spread(5, 62).forEach((dx) => latticeWindow(x + dx, BASE - 62, 9, 20));
  spread(5, 62).forEach((dx, i) => (i === 2 ? door(x, BASE, 10, 32) : latticeWindow(x + dx, BASE - 14, 8, 18)));
  pagoda({ x, w: 136, tiers: 3, y: BASE - 104, shrink: 0.76, gilt: true, opening: false });
};

const kumbheshwar = (x) => {
  const floor = plinth(x, 86, 2);
  pagoda({ x, w: 118, tiers: 5, y: floor, shrink: 0.81, storey: 0.25, gilt: true });
  // Nandi at the front
  add("roof", `M${x + 66} ${BASE - 11}q-2 -14 10 -16q6 -8 13 -5l5 4l-4 5l1 12Z`);
  lion(x - 74, BASE - 11, -1, 0.75);
};

const mahabouddha = (x) => {
  const y = plinth(x, 84, 2);
  add("body", box(x, y, 68, 58));
  add("line", hline(x, y - 58, 74) + hline(x, y - 50, 68));
  spread(7, 58).forEach((dx, i) =>
    i === 3 ? door(x, y, 9, 34) : add("hollow", arch(x + dx, y - 6, 6, 32)),
  );
  shikhara(x, y - 56, 46, 236, true);
  [-54, 54].forEach((dx) => shikhara(x + dx, y - 58, 15, 74, true));
};

const goldenTemple = (x) => {
  // Hiranya Varna Mahavihar: gilt roofs above the monastery courtyard
  const y = plinth(x, 118, 1);
  add("body", box(x, y, 108, 62));
  add("line", hline(x, y - 58, 108));
  spread(8, 92).forEach((dx) => latticeWindow(x + dx, y - 18, 8, 22));
  tiledRoof(x, y - 58, 122, 74, 24);
  pagoda({ x, w: 118, tiers: 3, y: y - 78, shrink: 0.74, gilt: true, opening: false });
  add("gold", `${box(x, y, 15, 44)}M${x - 22} ${y - 42}Q${x} ${y - 62} ${x + 22} ${y - 42}Z`);
  add("glow", arch(x, y, 8, 33));
  [-10, 0, 10].forEach((dx) => add("gold", `M${x + dx - 1.5} ${y - 150}h3v64l-1.5 5l-1.5 -5Z`));
  lion(x - 32, y, -1);
  lion(x + 32, y, 1);
};

const machhindranath = (x) => {
  const floor = plinth(x, 108, 2);
  pagoda({ x, w: 158, tiers: 3, y: floor, shrink: 0.73, gilt: true });
  // Prayer wheels along the base, animal pillars in front
  spread(12, 62).forEach((dx) => add("gold", box(x + dx, floor - 2, 3, 9)));
  [-92, 92].forEach((dx) => {
    const top = pillar(x + dx, BASE, 40);
    lion(x + dx, top + 6, Math.sign(dx), 0.7);
  });
};

const stupa = (x) => {
  const y = plinth(x, 128, 2, BASE, 9);
  add("body", `M${x - 104} ${y}C${x - 104} ${y - 84} ${x - 50} ${y - 104} ${x} ${y - 104}C${x + 50} ${y - 104} ${x + 104} ${y - 84} ${x + 104} ${y}Z`);
  add("shade", `M${x + 30} ${y}C${x + 60} ${y - 50} ${x + 50} ${y - 90} ${x + 30} ${y - 101}C${x + 74} ${y - 92} ${x + 104} ${y - 66} ${x + 104} ${y}Z`);
  add("line", `M${x - 98} ${y - 34}Q${x} ${y - 14} ${x + 98} ${y - 34}M${x - 80} ${y - 64}Q${x} ${y - 46} ${x + 80} ${y - 64}`);
  add("hollow", arch(x, y, 9, 24));
  add("line", arch(x, y, 13, 29));
  // Harmika with the watching eyes, thirteen rings, parasol
  const hy = y - 102;
  add("gold", box(x, hy, 21, 28));
  add("inlay", `M${x - 16} ${hy - 15}q6 -7 13 0q-7 4 -13 0ZM${x + 3} ${hy - 15}q6 -7 13 0q-7 4 -13 0ZM${x - 1} ${hy - 11}q4 2 0 6l-1.6 -1q2 -2 0 -4Z`);
  range(13).forEach((i) => add("gold", box(x, hy - 30 - i * 5, 17 - i * 1.15, 3.6)));
  add("roof", `M${x - 12} ${hy - 95}Q${x} ${hy - 107} ${x + 12} ${hy - 95}Z`);
  gajur(x, hy - 101, 0.7);
  // Prayer flags
  [-1, 1].forEach((side) => {
    const at = (t) => [x + side * t * 150, hy - 96 + t * 160 + Math.sin(t * Math.PI) * 24];
    add("line", `M${range(13).map((i) => at(i / 12).map(n).join(" ")).join("L")}`);
    range(12).forEach((i) => {
      const [fx, fy] = at((i + 0.5) / 12);
      add(i % 2 ? "gold" : "line", `M${n(fx - 3.5)} ${n(fy)}h7v8h-7Z`);
    });
  });
};

const chyasinDega = (x) => {
  // The octagonal stone Krishna temple
  let y = plinth(x, 104, 3);
  shikhara(x, y - 84, 30, 118);
  [[74, 48, 8, [-60, -20, 20, 60]], [50, 38, 6, [-38, 0, 38]]].forEach(([half, h, columns, kiosks]) => {
    add("body", box(x, y, half, h));
    add("shade", box(x + half * 0.75, y, half * 0.25, h));
    spread(columns, half - 10).forEach((dx) => add("hollow", arch(x + dx, y, 6, h - 12)));
    add("line", hline(x, y - h, half + 7) + hline(x, y - h + 7, half));
    y -= h;
    kiosks.forEach((dx) => kiosk(x + dx, y, 0.8));
  });
};

const charNarayan = (x) => {
  const floor = plinth(x, 100, 3);
  pagoda({ x, w: 138, tiers: 2, y: floor, shrink: 0.7 });
};

vishwanath(130);
inStone(krishnaMandir, 390);
inStone(garudaPillar, 548);
inStone(kingColumn, 628);
bhimsen(800);
talejuBell(984);
palace(1262);
taleju(1580);
kumbheshwar(1790);
mahabouddha(1985);
goldenTemple(2210);
machhindranath(2465);
inStone(stupa, 2730);
inStone(chyasinDega, 2985);
charNarayan(3210);
bhimsen(3450);
add("body", `M0 ${BASE - 6}H${SKYLINE_WIDTH}V${BASE}H0Z`);

const PatanSkyline = ({ className = "" }) => (
  <svg className={`jatra-skyline ${className}`} viewBox={`0 0 ${SKYLINE_WIDTH} ${BASE}`}>
    {TONES.map((tone) => (
      <path key={tone} className={`patan-${tone}`} d={layers[tone]} />
    ))}
  </svg>
);

export default PatanSkyline;
