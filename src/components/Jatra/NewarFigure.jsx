import React from "react";

/* A man in Jyapu dress, shared by the dhime band and Bhoto Jatra: white tapalan,
   black waistcoat, patuka and topi. Chin at 0,0; about 27 up and 130 down.
   Arms are drawn by each scene, since they do the work. */

export const SKIN = "#a86a4f";
export const CLOTH = "#e6dcea";
const INK = "#2c0b18";

const NewarFigure = ({ topi = "black", patuka = "#d9305f", edge = "#c98316" }) => (
  <>
    <path d="M-5 -4H5L7 9Q0 14 -7 9Z" fill="#965b43" />
    <path d="M-25 130L-24 20Q-21 8 -7 5L0 11L7 5Q21 8 24 20L25 130Z" fill={CLOTH} />
    <path d="M-6 6L7 32M6 6L-3 18" stroke="#8f84a8" strokeWidth="1.4" fill="none" />
    <path
      d="M-20 10L-8 6Q-12 28 -7 52H-23L-23 22ZM20 10L8 6Q13 28 8 52H23L23 22Z"
      fill="#17111d"
      stroke={edge}
      strokeWidth="1.3"
    />
    <path d="M-24 48Q0 55 24 48V61Q0 68 -24 61Z" fill={patuka} />
    <path d="M-24 54Q0 61 24 54" stroke={INK} strokeOpacity="0.4" fill="none" />
    <path d="M-12 -14Q-13 -28 0 -28Q13 -28 12 -14Q11 2 0 3Q-11 2 -12 -14Z" fill={SKIN} />
    <circle cx="-12" cy="-12" r="2.8" fill={SKIN} />
    <circle cx="12" cy="-12" r="2.8" fill={SKIN} />
    {topi === "dhaka" ? (
      <>
        <path d="M-13 -18L-12 -33Q2 -39 13 -31V-18Q0 -23 -13 -18Z" fill="#c22a4c" />
        <path d="M-12 -23L-8 -28L-4 -23L0 -28L4 -23L8 -28L12 -23" stroke="#ffe09a" strokeWidth="1.5" fill="none" />
      </>
    ) : (
      <>
        <path d="M-13 -18V-37Q0 -40 13 -31V-18Q0 -23 -13 -18Z" fill="#17111d" stroke={edge} strokeWidth="1.2" />
        <path d="M-13 -22Q0 -27 13 -22" stroke={edge} fill="none" />
      </>
    )}
    <path d="M0 -18V-15" stroke="#d9305f" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M-8 -11Q-5.5 -14 -3 -11M3 -11Q5.5 -14 8 -11" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <path d="M-5 -5Q0 1 5 -5Z" fill="#fff9ee" stroke={INK} strokeWidth="0.9" />
  </>
);

export default NewarFigure;
