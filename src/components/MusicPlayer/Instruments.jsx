import React from "react";

/* Drawings for the player: the drumhead that stands for the record, and one
   instrument per track. The dhime, bhusya, muhali and ponga are the ones the
   band plays below, see DhimeBand.jsx. Decoration only. */

const BRASS = "#e0a83a";
const LIGHT = "#ffdf94";
const CREAM = "#f0dcc0";
const WOOD = "#5a2a18";

// Lacing that runs in and out around the rim
const LACES = 28;
const LACING =
  Array.from({ length: LACES * 2 }, (_, i) => {
    const angle = (i * Math.PI) / LACES;
    const radius = i % 2 ? 65 : 76;
    return `${i ? "L" : "M"}${(radius * Math.cos(angle)).toFixed(1)} ${(radius * Math.sin(angle)).toFixed(1)}`;
  }).join("") + "Z";

export const DrumHead = () => (
  <svg viewBox="-80 -80 160 160" aria-hidden>
    <defs>
      <radialGradient id="baja-hide" cx="0.38" cy="0.32" r="0.75">
        <stop offset="0" stopColor="#fff5df" />
        <stop offset="0.6" stopColor="#ecd3a8" />
        <stop offset="1" stopColor="#b98d58" />
      </radialGradient>
      <radialGradient id="baja-khari" cx="0.38" cy="0.32" r="0.8">
        <stop offset="0" stopColor="#4a3a38" />
        <stop offset="0.55" stopColor="#1a1112" />
        <stop offset="1" stopColor="#0b0607" />
      </radialGradient>
    </defs>
    <g className="baja-rim">
      <circle r="78.5" fill="var(--cloth)" stroke={BRASS} strokeWidth="3" />
      <path d={LACING} fill="none" stroke={CREAM} strokeWidth="1.8" strokeLinejoin="round" />
    </g>
    <circle r="62.5" fill="none" stroke={BRASS} strokeWidth="4" />
    <circle r="64.5" fill="none" stroke="#7a4a12" />
    <g className="baja-skin">
      <circle r="60.5" fill="url(#baja-hide)" />
      <circle r="52" fill="none" stroke="#8a5a2c" strokeOpacity="0.35" />
      <circle r="49.5" fill="none" stroke="#8a5a2c" strokeOpacity="0.2" />
      {/* Khari, the black tuning paste */}
      <circle r="27" fill="url(#baja-khari)" stroke="#5c3a22" strokeWidth="1.4" />
      <g fill="none" stroke="#fff" strokeOpacity="0.09">
        <circle r="21" />
        <circle r="15" />
        <circle r="9" />
      </g>
    </g>
    <circle className="baja-ripple" r="58" fill="none" stroke="#7d2a26" strokeWidth="2" />
  </svg>
);

const DRAWINGS = {
  // Long copper horn
  ponga: (
    <>
      <path d="M8 35Q19 27 24 11L28 12.5Q23 30 10 37Z" fill="#c9762e" />
      <path d="M23.5 12Q22 7 18.5 4.5Q27 1.5 35 6.5Q30 8.5 28.5 13.5Z" fill={BRASS} />
      <path d="M14.5 28.5L18 31.5M20 20.5L25 22.5" stroke={LIGHT} strokeWidth="2" />
    </>
  ),
  // Shawm with a brass bell
  muhali: (
    <g transform="rotate(35 20 20)">
      <path d="M18.5 5H21.5L24 28H16Z" fill={WOOD} stroke={BRASS} strokeWidth="0.8" />
      <path d="M16 27H24L29.5 36Q20 39.5 10.5 36Z" fill={BRASS} />
      <path d="M20 1V5" stroke={CREAM} strokeWidth="2" />
      <path d="M20 10V24" stroke={LIGHT} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="0 4.5" />
    </g>
  ),
  // Barrel drum, seen from the side
  dhime: (
    <>
      <path d="M8 10Q20 6 32 10V30Q20 34 8 30Z" fill="#c9762e" stroke="#e0a83a" />
      <path d="M9 11L14 29L20 9L26 29L31 11" stroke={CREAM} strokeWidth="1.3" fill="none" />
      <ellipse cx="8" cy="20" rx="4" ry="10.5" fill={CREAM} stroke={BRASS} strokeWidth="1.6" />
      <ellipse cx="32" cy="20" rx="4" ry="10.5" fill={CREAM} stroke={BRASS} strokeWidth="1.6" />
    </>
  ),
  // Frame drum, held up by its rim
  damphu: (
    <>
      <circle cx="20" cy="20" r="15.5" fill="#a8622c" stroke={BRASS} />
      <circle cx="20" cy="20" r="12" fill={CREAM} stroke={WOOD} strokeWidth="0.8" />
      <circle cx="20" cy="20" r="7.5" fill="none" stroke="#b98d58" strokeWidth="0.8" />
      <circle cx="20" cy="20" r="13.8" fill="none" stroke={LIGHT} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="0 7.225" />
    </>
  ),
  // Fiddle carved from one block, waisted, with its bow
  sarangi: (
    <>
      <path d="M17.5 3H22.5V15Q28 18 25 24Q29 32 24 37H16Q11 32 15 24Q12 18 17.5 15Z" fill="#a8622c" stroke={LIGHT} strokeWidth="0.8" />
      <path d="M16 26H24Q26 31 23 35H17Q14 31 16 26Z" fill={CREAM} />
      <path d="M18.7 5V33M21.3 5V33" stroke={LIGHT} strokeWidth="0.8" />
      <path d="M14.5 6H25.5M14.5 10H25.5" stroke={BRASS} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M32 7Q37 20 31 34" stroke={BRASS} strokeWidth="1.6" fill="none" />
      <path d="M32 7L31 34" stroke={CREAM} strokeWidth="0.8" />
    </>
  ),
  // Pair of cymbals
  bhusya: (
    <>
      <g transform="rotate(18 13 21)">
        <ellipse cx="13" cy="21" rx="7" ry="14.5" fill="#c98a26" stroke={LIGHT} />
        <ellipse cx="13" cy="21" rx="3" ry="6" fill={LIGHT} />
      </g>
      <g transform="rotate(-18 27 21)">
        <ellipse cx="27" cy="21" rx="7" ry="14.5" fill={BRASS} stroke={LIGHT} />
        <ellipse cx="27" cy="21" rx="3" ry="6" fill="#a86c1a" />
      </g>
    </>
  ),
};

export const Instrument = ({ name }) => (
  <svg viewBox="0 0 40 40" className="block w-full h-full" aria-hidden>
    {DRAWINGS[name]}
  </svg>
);
