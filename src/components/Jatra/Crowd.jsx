import React, { useRef } from "react";
import { useComingAndGoing } from "./useComingAndGoing";

/* The jatra crowd. Back row: plain heads. Front row: thirteen kinds of people, with
   dancers and pairs shaking hands between them. Everyone is an element of their own,
   to come and go alone; standing people share three groups, which bounce out of
   step with each other. */

const WIDTH = 4800;
const GROUND = 170;

const TONES = [
  "back", "indigo", "wine", "teal", "black", "cream", "skin", "hair", "red", "gold", "line", "glow",
];
const blank = () => Object.fromEntries(TONES.map((tone) => [tone, ""]));
const backRow = [];
const groups = [[], [], []];
const dancers = [];

const n = (value) => +value.toFixed(1);
const circle = (x, y, r) => `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

/* Pen for one person: coordinates are relative to the chin, x mirrored by `dir`.
   Accepts absolute M L Q C Z commands only. */
const pen = (layers, cx = 0, cy = 0, dir = 1) => (tone, d) => {
  layers[tone] += d.replace(
    /(-?[\d.]+) (-?[\d.]+)/g,
    (_, x, y) => `${n(cx + dir * x)} ${n(cy + +y)}`,
  );
};
const spot = (x, y, r) =>
  `M${-r + x} ${y}C${-r + x} ${n(y - r * 1.33)} ${r + x} ${n(y - r * 1.33)} ${r + x} ${y}C${r + x} ${n(y + r * 1.33)} ${-r + x} ${n(y + r * 1.33)} ${-r + x} ${y}Z`;

/* ---------- Shared parts ---------- */

const torso = (draw, tone) =>
  draw(tone, "M-22 130L-23 20Q-21 8 -8 5L8 5Q21 8 23 20L22 130Z");
const head = (draw) => {
  draw("skin", "M-5 -4L5 -4L6 8Q0 12 -6 8Z");
  draw("skin", "M-11 -14Q-12 -27 0 -27Q12 -27 11 -14Q10 1 0 2Q-10 1 -11 -14Z");
  draw("skin", `${spot(-11, -12, 2.6)}${spot(11, -12, 2.6)}`);
};
const face = (draw) => {
  draw("hair", `${spot(-4, -13, 1.3)}${spot(5, -13, 1.3)}`);
  draw("line", "M-7 -17L-2 -17.5M3 -17.5L8 -17M1 -12L2 -8M-3 -4.5Q1 -2 5 -4.5");
};
// Dhaka topi: slanted crown with a woven zigzag
const topi = (draw, tone) => {
  draw(tone, "M-12 -18L-11 -31Q2 -37 12 -29L12 -18Q0 -22 -12 -18Z");
  draw("line", "M-11 -22L-7 -27L-3 -22L1 -27L5 -22L9 -27L12 -23");
};
const shortHair = (draw) =>
  draw("hair", "M-12 -13Q-14 -31 1 -31Q14 -30 12 -13Q10 -21 3 -22Q-6 -20 -9 -21Z");
const backOfHead = (draw) => {
  draw("skin", "M-5 -4L5 -4L6 8Q0 12 -6 8Z");
  draw("skin", `${spot(-11, -12, 2.6)}${spot(11, -12, 2.6)}`);
  draw("hair", "M-11 -14Q-12 -28 0 -28Q12 -28 11 -14Q10 -3 0 -2Q-10 -3 -11 -14Z");
};
const bun = (draw) => {
  draw("hair", `${spot(-3, -31, 7)}M-12 -9Q-15 -30 0 -30Q15 -30 12 -9Q11 -20 2 -24Q-8 -20 -12 -9Z`);
  draw("red", `${spot(-9, -31, 2.4)}${spot(-6, -36, 2.4)}`);
  draw("gold", `${spot(-12, -7, 1.8)}${spot(12, -7, 1.8)}`);
  draw("red", spot(1, -19, 1.5));
};
// Waistcoat over a white shirt. Tones paint in a fixed order with cream on top,
// so the coat is the body and the shirt shows at the neck, hem and shoulders.
const waistcoat = (draw, tone) => {
  torso(draw, tone);
  draw("cream", "M-7 5L7 5L2 34L-2 34ZM-23 18Q-21 9 -14 7L-17 30L-22 48ZM23 18Q21 9 14 7L17 30L22 48Z");
  draw("line", "M0 14L0 40M-12 44L-6 44M6 44L12 44");
};
const marigolds = (draw) =>
  draw(
    "gold",
    [[-10, 9], [-10, 16], [-8, 23], [-4, 29], [1, 31], [6, 28], [9, 22], [10, 15], [10, 8]]
      .map(([x, y]) => spot(x, y, 2.7))
      .join(""),
  );
const arm = (draw, tone, sx, sy, ex, ey, hx, hy) => {
  // Tapered sleeve from shoulder through elbow to wrist, then the hand
  draw(tone, `M${sx - 5} ${sy + 4}L${ex - 5} ${ey + 2}L${hx - 3.5} ${hy + 5}L${hx + 3.5} ${hy + 5}L${ex + 5} ${ey + 4}L${sx + 6} ${sy + 12}Z`);
  draw("skin", spot(hx, hy + 1, 4));
};

/* ---------- Newari dress ---------- */

// Haku patasi: black sari with a red border and a white patuka at the waist.
// Only about 60 units below the chin are on screen, so the border sits high.
const hakuPatasi = (draw) => {
  torso(draw, "black");
  draw("red", "M-23 53L23 53L23 59L-23 59ZM-9 5L-5 4L6 32L1 34ZM9 5L5 4L-4 26L0 32Z");
  draw("cream", "M-22 34Q0 41 22 34L22 45Q0 52 -22 45Z");
  draw("line", "M-20 38Q0 45 20 38M-20 42Q0 49 20 42");
};
// Tayo: beaded necklace with a large gold pendant
const tayo = (draw) => {
  draw("gold", `${[[-9, 9], [-7, 14], [-4, 18], [4, 18], [7, 14], [9, 9]].map(([x, y]) => spot(x, y, 1.9)).join("")}M0 17L6 23L0 31L-6 23Z`);
  draw("red", spot(0, 23, 2));
};
// Lunswan: gold flower worn on the hair
const lunswan = (draw) => {
  draw("gold", [[0, -40], [7, -36], [4, -29], [-4, -29], [-7, -36]].map(([x, y]) => spot(x, y, 3.8)).join(""));
  draw("red", spot(0, -34, 3));
};
// Bhadgaunle topi: plain black cap, taller at the back
const blackTopi = (draw) => {
  draw("black", "M-12 -18L-12 -35Q0 -38 12 -30L12 -18Q0 -22 -12 -18Z");
  draw("cream", "M-12 -18Q0 -22 12 -18L12 -20Q0 -24 -12 -20Z");
};

/* ---------- People ---------- */

const people = [
  // Farmer in topi and waistcoat, watching the rath with a palm raised
  (draw, coat) => {
    waistcoat(draw, coat);
    head(draw);
    face(draw);
    topi(draw, "red");
    arm(draw, "cream", 18, 14, 29, 2, 25, -22);
  },
  // Jyapu woman in haku patasi, black with a red border, and a white shawl
  (draw) => {
    hakuPatasi(draw);
    draw("cream", "M-22 14Q-8 4 0 8L22 34L20 44L-6 22L-23 32Z");
    draw("line", "M-14 13L12 36M-18 20L8 40");
    head(draw);
    face(draw);
    bun(draw);
    marigolds(draw);
  },
  // Dhime drummer
  (draw, coat) => {
    torso(draw, coat);
    draw("red", "M-20 12L-14 8L18 46L14 52Z");
    head(draw);
    face(draw);
    topi(draw, "black");
    draw("wine", "M-24 38L24 32L27 68L-21 74Z");
    draw("cream", "M-24 38Q-31 56 -21 74Q-14 56 -24 38ZM24 32Q17 50 27 68Q34 50 24 32Z");
    draw("line", "M-19 38L-10 72L0 36L10 70L20 33M-17 73L-8 37L2 71L12 34L22 68");
    arm(draw, coat, 17, 14, 32, 22, 36, 42);
    draw("gold", "M34 40L37 38L46 60L43 62Z");
  },
  // Seen from behind, holding up a butter lamp
  (draw, coat, at) => {
    torso(draw, coat);
    draw("line", "M0 10L0 70M-16 24Q0 32 16 24");
    backOfHead(draw);
    topi(draw, "gold");
    arm(draw, coat, 17, 14, 27, -10, 24, -36);
    at(24, -43);
  },
  // Father with a child on his shoulders waving a flag
  (draw, coat) => {
    torso(draw, coat);
    head(draw);
    face(draw);
    shortHair(draw);
    draw("red", "M-10 -29Q-13 -54 0 -56Q13 -54 10 -29Q0 -35 -10 -29Z");
    draw("teal", "M-14 -30L-8 -31L-9 6L-15 6ZM14 -30L8 -31L9 6L15 6Z");
    draw("skin", `${spot(0, -65, 8.5)}${spot(-12, 8, 3)}${spot(12, 8, 3)}`);
    draw("hair", `M-9 -65Q-10 -77 0 -77Q10 -77 9 -65Q5 -71 -2 -71Z${spot(-3, -65, 1)}${spot(4, -65, 1)}`);
    draw("line", "M-2 -60Q1 -58 4 -60");
    draw("red", "M8 -50L18 -62L21 -59L11 -44Z");
    draw("skin", spot(20, -62, 2.8));
    draw("line", "M20 -58L23 -92");
    draw("red", "M23 -92L45 -84L22 -77Z");
  },
  // Woman carrying a puja thali of flowers and light
  (draw) => {
    torso(draw, "red");
    draw("gold", "M-23 18L-18 10L22 62L20 70Z");
    head(draw);
    face(draw);
    bun(draw);
    draw("red", "M-20 16L-26 40L-12 50L-10 44L-17 38L-13 18ZM20 16L26 40L12 50L10 44L17 38L13 18Z");
    draw("gold", "M-22 46L22 46Q18 54 0 54Q-18 54 -22 46Z");
    draw("cream", `${spot(-12, 43, 3.4)}${spot(12, 43, 3.4)}`);
    draw("glow", `${spot(-5, 42, 3.2)}${spot(5, 42, 3.2)}M-2 45Q-3 38 0 32Q3 38 2 45Z`);
  },
  // Bhusya: cymbals clashed overhead
  (draw, coat) => {
    waistcoat(draw, coat);
    head(draw);
    face(draw);
    topi(draw, "red");
    arm(draw, "cream", -18, 14, -29, -8, -11, -42);
    arm(draw, "cream", 18, 14, 29, -8, 11, -42);
    draw("gold", "M-10 -58Q-1 -44 -8 -30Q-13 -44 -10 -58ZM10 -58Q1 -44 8 -30Q13 -44 10 -58Z");
    marigolds(draw);
  },
  // Filming the chariot
  (draw, coat) => {
    torso(draw, coat);
    draw("line", "M-14 12Q0 26 14 12M0 20L0 80");
    backOfHead(draw);
    arm(draw, coat, -17, 14, -25, -8, -9, -36);
    arm(draw, coat, 17, 14, 25, -8, 9, -36);
    draw("black", "M-13 -51L13 -51L13 -35L-13 -35Z");
    draw("glow", "M-11 -49L11 -49L11 -37L-11 -37Z");
    draw("red", "M-1.5 -48L1.5 -48L4 -40L4 -37L-4 -37L-4 -40Z");
  },
  // Elder: white moustache, glasses, shawl
  (draw, coat) => {
    torso(draw, coat);
    draw("cream", "M-6 5L6 5L12 46L8 130L-2 130L4 40Z");
    draw("line", "M-18 30L-4 52M-18 44L-4 66M18 30L12 46");
    head(draw);
    face(draw);
    topi(draw, "wine");
    draw("cream", "M-5 -7Q1 -10 7 -7Q4 -4 1 -6Q-2 -4 -5 -7Z");
    draw("line", `${spot(-4, -13, 4)}${spot(5, -13, 4)}`);
  },
  // Woman in haku patasi pouring aila from a raised brass anti
  (draw) => {
    hakuPatasi(draw);
    head(draw);
    face(draw);
    bun(draw);
    lunswan(draw);
    tayo(draw);
    arm(draw, "black", 18, 14, 30, 4, 27, -20);
    draw("red", "M23 -15L31 -15L31 -11L23 -11Z");
    draw("gold", "M24 -44L32 -44L31 -37Q39 -32 36 -24Q28 -17 21 -24Q18 -32 25 -37ZM22 -31L10 -40L8 -37L20 -25Z");
  },
  // Jyapu flute player: white tapalan, black waistcoat, patuka, black topi
  (draw) => {
    waistcoat(draw, "black");
    draw("red", "M-22 38Q0 44 22 38L22 48Q0 54 -22 48ZM8 47L15 47L18 66L10 66Z");
    head(draw);
    face(draw);
    blackTopi(draw);
    arm(draw, "cream", 18, 14, 29, 20, 27, -4);
    arm(draw, "cream", -17, 14, -16, 26, 12, 2);
    draw("gold", "M-3 -6L-2 -9L41 0L40 4Z");
  },
  // Bride in a red and gold parsi, holding a sinhamu of vermilion
  (draw) => {
    torso(draw, "red");
    draw("gold", "M-9 5L-5 4L1 26L-3 28ZM9 5L5 4L-1 22L3 28ZM-23 52L23 52L23 58L-23 58ZM-22 34Q0 41 22 34L22 38Q0 45 -22 38Z");
    draw("gold", [[-14, 20], [14, 20], [-15, 29], [15, 29], [-12, 46], [0, 49], [12, 46]].map(([x, y]) => spot(x, y, 1.6)).join(""));
    head(draw);
    face(draw);
    bun(draw);
    lunswan(draw);
    draw("gold", "M-12 -20Q0 -27 12 -20L12 -23Q0 -30 -12 -23Z");
    tayo(draw);
    arm(draw, "red", 18, 14, 24, 30, 8, 36);
    arm(draw, "red", -18, 14, -24, 30, -8, 36);
    draw("gold", "M-7 38L7 38L4 43L4 47L-4 47L-4 43ZM-6 37Q0 22 6 37Z");
  },
  // Grandmother in haku patasi and a white ga shawl, holding a lamp
  (draw, coat, at) => {
    hakuPatasi(draw);
    draw("cream", "M-23 18Q-18 4 0 7Q18 4 23 18L22 32Q12 18 0 20Q-12 18 -22 32Z");
    draw("red", "M-22 32Q-12 18 0 20Q12 18 22 32L22 35Q12 21 0 23Q-12 21 -22 35Z");
    head(draw);
    draw("cream", `${spot(-3, -30, 6)}M-12 -9Q-15 -29 0 -29Q15 -29 12 -9Q11 -20 2 -23Q-8 -20 -12 -9Z`);
    face(draw);
    draw("red", `${spot(-8, -31, 2.2)}${spot(1, -19, 1.5)}`);
    draw("gold", `${spot(-12, -7, 2)}${spot(12, -7, 2)}`);
    arm(draw, "black", 18, 16, 28, 26, 26, 8);
    at(26, 1);
  },
];

// Back row: heads and shoulders between the front figures
for (let i = 0, x = 26; x < WIDTH; i++, x += 33 + ((i * 7) % 12)) {
  const y = 74 + ((i * 13) % 17);
  backRow.push({
    x,
    d: `${circle(x, y, 10)}M${x - 20} ${GROUND}V${y + 24}Q${x - 18} ${y + 11} ${x} ${y + 11}Q${x + 18} ${y + 11} ${x + 20} ${y + 24}V${GROUND}Z`,
  });
}

// Dancers are drawn around their own chin, arms apart so they can swing
const dancer = (kind) => {
  const body = blank();
  const left = blank();
  const right = blank();
  const draw = pen(body);
  const sleeve = ["cream", "black", "wine"][kind];
  if (kind === 1) {
    hakuPatasi(draw);
  } else {
    if (kind === 0) waistcoat(draw, "indigo");
    else torso(draw, sleeve);
    draw("red", "M-22 52L22 52L22 59L-22 59ZM8 58L16 58L19 84L10 84Z");
  }
  head(draw);
  face(draw);
  if (kind === 1) bun(draw);
  else topi(draw, kind === 0 ? "red" : "gold");
  marigolds(draw);

  arm(pen(left), sleeve, -18, 14, -31, -6, -25, -34);
  arm(pen(right), sleeve, 18, 14, 31, -6, 25, -34);
  // A scarf in one hand, bangles or a flower in the other
  pen(right)("red", "M22 -36L28 -36Q46 -50 52 -34Q58 -20 66 -30Q62 -8 48 -20Q40 -32 28 -28Z");
  pen(left)("gold", `${spot(-25, -40, 3.2)}M-30 -27L-21 -27L-21 -24.5L-30 -24.5Z`);
  return { body, left, right };
};
const DANCERS = [dancer(0), dancer(1), dancer(2)];

// The clasped arms of a pair standing 64 apart, drawn around the left chin
const clasp = blank();
[["cream", pen(clasp)], ["indigo", pen(clasp, 64, 0, -1)]].forEach(([sleeve, draw]) => {
  draw(sleeve, "M13 12Q22 8 24 20L25 29L30 28L31 39L18 42Q13 40 12 32Z");
  draw("line", "M18 24L19 33");
  draw("skin", `${spot(33, 32, 5.5)}M28 28L34 27L34 38L28 39Z`);
});
pen(clasp)("line", "M30 30L35 34M31 34L35 37");

const coats = ["indigo", "teal", "wine", "indigo", "wine", "teal", "black"];
for (let i = 0, k = 0, x = 30; x < WIDTH; i++, x += 51 + ((i * 11) % 14)) {
  const y = 98 + ((i * 17) % 15);
  const group = groups[i % 3];
  const body = blank();
  if (i % 9 === 2) {
    const a = pen(body, x, y);
    waistcoat(a, "teal");
    head(a);
    face(a);
    topi(a, "red");
    const b = pen(body, x + 64, y, -1);
    torso(b, "indigo");
    marigolds(b);
    head(b);
    face(b);
    shortHair(b);
    group.push({ x, y, body, pair: true, lamps: [] });
    x += 64;
  } else if (i % 3 === 1) {
    dancers.push({ x, y, kind: dancers.length % 3 });
  } else {
    // Step of 4 through thirteen types: neighbours never repeat
    const dir = i % 5 === 2 ? -1 : 1;
    const lamps = [];
    people[(k * 4) % people.length](
      pen(body, x, y, dir),
      coats[k % coats.length],
      (dx, dy) => lamps.push([x + dir * dx, y + dy]),
    );
    group.push({ x, y, body, lamps });
    k++;
  }
}

const Layers = ({ of }) =>
  TONES.filter((tone) => of[tone]).map((tone) => (
    <path key={tone} className={`crowd-${tone}`} d={of[tone]} />
  ));

const Lamp = ({ x, y, delay }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle className="jatra-halo" r="20" />
    <path d="M-8 0H8Q6 7 0 7Q-6 7 -8 0Z" fill="#c98316" />
    <path
      className="jatra-flame"
      style={{ animationDelay: `${delay}s` }}
      d="M0 -17C6 -8 5 0 0 0C-5 0 -6 -8 0 -17Z"
    />
  </g>
);

// How far along the drawing the right edge of the screen is. Heights as in Jatra.css,
// where it also starts 4vw to the left and follows the mouse by 2vw
const screenful = () => {
  const height = window.innerWidth < 1024 ? 0.105 : 0.14;
  return ((window.innerWidth * 1.06) / (window.innerHeight * height)) * GROUND;
};

const between = (from, to) => from + Math.random() * (to - from);

/* How one person comes to the square in the opening, and leaves it at the end: from
   either side, mostly the nearer one, at their own pace and moment. They start just
   off the screen, and those whose place is off the screen do not walk at all.
   See HeroIntro.css and Jatra.css */
const VIEW = screenful();
const ARRIVED = 16;
const walk = (x) => {
  const nearer = x < VIEW / 2 ? -1 : 1;
  const way = Math.random() < 0.9 ? nearer : -nearer;
  const style = { "--way": way, "--late": `${between(0, 2.2).toFixed(2)}s` };
  if (x > VIEW + 60) return { className: "crowd-homeward", style };

  const distance = (way < 0 ? x : VIEW - x) + 110;
  const time = Math.min(distance / between(90, 140), ARRIVED - 1);
  const steps = Math.max(2, Math.round(time / 1));
  return {
    className: "crowd-homeward crowd-comes",
    style: {
      ...style,
      "--from": `${Math.round(way * distance)}px`,
      "--walk": `${time.toFixed(2)}s`,
      "--start": `${between(0.4, Math.max(0.5, ARRIVED - time)).toFixed(2)}s`,
      "--steps": steps,
    },
  };
};
// In the order they are drawn
const everyone = [...backRow, ...groups.flat(), ...dancers];
everyone.forEach((person) => {
  person.walk = walk(person.x);
});

const Crowd = () => {
  const svg = useRef(null);
  useComingAndGoing(svg, everyone, GROUND);

  return (
    <svg ref={svg} className="jatra-crowd" viewBox={`0 0 ${WIDTH} ${GROUND}`}>
      {backRow.map(({ x, d, walk }) => (
        <path key={x} {...walk} className={`crowd-back ${walk.className}`} d={d} />
      ))}
      {groups.map((group, g) => (
        <g key={g} className="crowd-bounce" style={{ animationDelay: `${g * -0.41}s` }}>
          {group.map(({ x, y, body, pair, lamps, walk }, i) => (
            <g key={x} {...walk}>
              <Layers of={body} />
              {pair && (
                <g transform={`translate(${x} ${y})`}>
                  <g className="crowd-handshake">
                    <Layers of={clasp} />
                  </g>
                </g>
              )}
              {lamps.map(([lampX, lampY]) => (
                <Lamp key={lampX} x={lampX} y={lampY} delay={(i % 5) * -0.37} />
              ))}
            </g>
          ))}
        </g>
      ))}
      {dancers.map(({ x, y, kind, walk }, i) => (
        <g key={x} {...walk}>
          <g transform={`translate(${x} ${y})`}>
            <g className="crowd-dancer" style={{ "--beat": `${(i % 4) * -0.33}s` }}>
              <g className="crowd-arm crowd-arm-left">
                <Layers of={DANCERS[kind].left} />
              </g>
              <g className="crowd-arm crowd-arm-right">
                <Layers of={DANCERS[kind].right} />
              </g>
              <Layers of={DANCERS[kind].body} />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
};

export default Crowd;
