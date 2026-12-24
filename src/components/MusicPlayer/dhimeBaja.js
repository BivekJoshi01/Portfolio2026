/* Dhime baja, synthesized: the deep skin of the dhime, the cane on the other
   skin, bhusya cymbals, and a ponga horn that calls once a phrase.
   One character is one step: X strong, x light, . rest. */
const BARS = {
  main: {
    skin: "X..x..X...X.x...",
    cane: "..x.x..xx.x..xxx",
    bhusya: "X...x...X...x.x.",
  },
  answer: {
    skin: "X..X..X..X..X.x.",
    cane: ".xx.xx.xx.xx.xXx",
    bhusya: "X..x..X..x..X.x.",
  },
  roll: {
    skin: "X.x.X.x.X.X.XxXx",
    cane: "x.xxx.xxxxxxXXXX",
    bhusya: "X...X...X.X.X.X.",
  },
};
const PHRASE = ["main", "main", "answer", "main", "main", "main", "answer", "roll"];
const STEPS = 16;
const FORCE = { X: 1, x: 0.5 };

const noises = new WeakMap();
const noiseOf = (ctx) => {
  if (!noises.has(ctx)) {
    const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    noises.set(ctx, buffer);
  }
  return noises.get(ctx);
};

// Gain that jumps to its peak and dies away
const strike = (ctx, out, when, peak, secs) => {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(peak, when + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + secs);
  gain.connect(out);
  return gain;
};

const tone = (ctx, out, when, secs, type, from, to = from) => {
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(from, when);
  osc.frequency.exponentialRampToValueAtTime(to, when + Math.min(0.09, secs));
  osc.connect(out);
  osc.start(when);
  osc.stop(when + secs);
};

const hiss = (ctx, out, when, secs, type, frequency, q = 1) => {
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  source.buffer = noiseOf(ctx);
  filter.type = type;
  filter.frequency.value = frequency;
  filter.Q.value = q;
  source.connect(filter).connect(out);
  source.start(when, Math.random() * 0.4);
  source.stop(when + secs);
};

const skin = (ctx, out, when, force) => {
  tone(ctx, strike(ctx, out, when, 0.6 * force, 0.42), when, 0.42, "sine", 165, 74);
  // Second partial, so the drum is heard on small speakers too
  tone(ctx, strike(ctx, out, when, 0.2 * force, 0.2), when, 0.2, "triangle", 270, 150);
  hiss(ctx, strike(ctx, out, when, 0.16 * force, 0.04), when, 0.04, "lowpass", 900);
};

const cane = (ctx, out, when, force) => {
  tone(ctx, strike(ctx, out, when, 0.16 * force, 0.09), when, 0.09, "triangle", 430, 340);
  hiss(ctx, strike(ctx, out, when, 0.4 * force, 0.06), when, 0.06, "bandpass", 2100, 1.4);
};

const bhusya = (ctx, out, when, force) => {
  const secs = 0.18 + force * 0.4;
  hiss(ctx, strike(ctx, out, when, 0.09 * force, secs), when, secs, "highpass", 5200);
  const ring = strike(ctx, out, when, 0.018 * force, secs);
  [1130, 1710, 2390, 3270].forEach((hz) => tone(ctx, ring, when, secs, "square", hz));
};

const ponga = (ctx, out, when, secs) => {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(0.09, when + 0.25);
  gain.gain.setValueAtTime(0.09, when + secs * 0.7);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + secs);
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 850;
  filter.connect(gain).connect(out);
  tone(ctx, filter, when, secs, "sawtooth", 138, 147);
  tone(ctx, filter, when, secs, "sawtooth", 208, 221);
};

export const scheduleDhimeStep = (ctx, out, step, when, stepSecs) => {
  const at = step % STEPS;
  const barIndex = Math.floor(step / STEPS) % PHRASE.length;
  const bar = BARS[PHRASE[barIndex]];
  if (FORCE[bar.skin[at]]) skin(ctx, out, when, FORCE[bar.skin[at]]);
  if (FORCE[bar.cane[at]]) cane(ctx, out, when, FORCE[bar.cane[at]]);
  if (FORCE[bar.bhusya[at]]) bhusya(ctx, out, when, FORCE[bar.bhusya[at]]);
  if (barIndex === 0 && at === 0) ponga(ctx, out, when, stepSecs * 14);
};
