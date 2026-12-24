import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Bhoto from "./Bhoto";
import Chariot from "./Chariot";
import Crowd from "./Crowd";
import DhimeBand from "./DhimeBand";
import Moonrise from "./Moonrise";
import Narasimha from "./Narasimha";
import PatanSkyline from "./PatanSkyline";
import "./Jatra.css";

/* Parallax scene behind the site: Patan Durbar, the Rato Machhindranath
   chariot at sunset, the crowd, Narasimha from Kartik Naach by moonlight, the
   dhime band at the music player, and Bhoto Jatra at the end.

   One rAF loop eases towards the scroll and pointer position, writes CSS
   variables on the root, and stops once settled. Jatra.css turns those into
   transforms, so React never re-renders while scrolling. */

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// 1 while a section fills the screen, 0 before and after
const presence = (off) => clamp(1.25 - Math.abs(off) * 2.2, 0, 1);

const Jatra = () => {
  const rootRef = useRef(null);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  // Daylight is only there for the opening, see HeroIntro.css
  const [opening] = useState(() => "intro" in document.documentElement.dataset);

  useEffect(() => {
    const root = rootRef.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Behind the grid canvas, outside this component
    const nightSky = document.querySelector(".sky-night");
    const blackSky = document.querySelector(".sky-black");
    const glows = document.querySelector(".bg");
    const paintSky = (night, dusk, dark) => {
      nightSky.style.opacity = night;
      blackSky.style.opacity = Math.max(dusk * 0.6, dark);
      glows.style.opacity = 1 - dark;
    };
    const now = { s: 0, n: 0, band: 0, bhoto: 0, m: still.matches ? 0 : -1, set: 0, dusk: 0, night: 0, dark: 0, mx: 0, my: 0 };
    const goal = { ...now };
    let frame = 0;
    let last = 0;

    const tick = (time = performance.now()) => {
      // Same easing per second at any frame rate
      const ease = 1 - Math.exp(-Math.min(time - last, 120) / 175);
      last = time;
      let moving = false;
      for (const key in now) {
        const gap = goal[key] - now[key];
        const settled = still.matches || Math.abs(gap) < 0.0008;
        now[key] = settled ? goal[key] : now[key] + gap * ease;
        moving ||= !settled;
        root.style.setProperty(`--${key}`, now[key].toFixed(4));
      }
      // Off stage, Narasimha and the fire are not rendered at all
      root.toggleAttribute("data-stage", now.n > 0.01);
      root.toggleAttribute("data-band", now.band > 0.01);
      // The chariot sets off once the last screen is in view, and may start over
      // only after it has been left
      if (now.bhoto > 0.6) root.setAttribute("data-finale", "");
      else if (now.bhoto <= 0.01) root.removeAttribute("data-finale");
      root.toggleAttribute("data-night", now.night > 0.5);
      paintSky(now.night, now.dusk, now.dark);
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const onScroll = ({ target }) => {
      // Page scrollers only, not the playlist or a textarea
      if (!(target.clientHeight >= window.innerHeight * 0.9)) return;
      const stage = document.querySelector("[data-jatra-stage]");
      // The home page scrolls inside the layout, which has a little scroll of its own
      const page = stage?.parentElement ?? target;
      // While the projects are held on screen the scene waits for them
      const held = page.querySelector("[data-held-scroll]");
      const heldLength = Number(held?.dataset.heldScroll ?? 0);
      const heldPassed = held ? clamp(-held.getBoundingClientRect().top, 0, heldLength) : 0;
      // Screens scrolled; without motion the scene stays put
      goal.s = still.matches ? 0 : clamp((page.scrollTop - heldPassed) / window.innerHeight, 0, 7);

      // Narasimha is fully risen when the stats section fills the screen
      if (stage) {
        const offset = (el) => {
          const { top, height } = el.getBoundingClientRect();
          return (top + height / 2 - window.innerHeight / 2) / window.innerHeight;
        };
        const off = offset(stage);
        goal.n = presence(off);
        // First the sun goes down and the sky dims, until the moon lights it again
        goal.set = clamp((1.95 - off) / 0.95, 0, 1);
        goal.dusk = Math.min(goal.set, clamp((off - 0.1) / 0.65, 0, 1));
        // The moon crosses from the other side; the night stays
        goal.m = still.matches ? 0 : clamp(-off, -1, 1);
        goal.night = clamp(1.1 - off * 1.4, 0, 1);
        // From there the moonlight drains away: pitch black by the music player
        const bandStage = page.querySelector("[data-band-stage]");
        const toBand = offset(bandStage) - (heldLength - heldPassed) / window.innerHeight;
        const passed = Math.max(0, -off - heldPassed / window.innerHeight);
        goal.dark = passed / (passed + Math.max(0, toBand) || 1);
        // The band waits until the space below the player is on screen
        const below = bandStage.getBoundingClientRect().bottom / window.innerHeight - 1;
        goal.band = clamp(1.25 - Math.abs(below) * 7, 0, 1);
        goal.bhoto = presence(offset(page.querySelector("[data-bhoto-stage]")));
      } else {
        goal.n = goal.band = goal.bhoto = 0;
      }
      wake();
    };
    const onPointer = (event) => {
      if (still.matches || event.pointerType === "touch") return;
      goal.mx = (event.clientX / window.innerWidth) * 2 - 1;
      goal.my = (event.clientY / window.innerHeight) * 2 - 1;
      wake();
    };

    tick();
    // Capture phase: pages scroll inside their own containers
    document.addEventListener("scroll", onScroll, true);
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      paintSky(0, 0, 0);
      document.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [pathname]);

  return (
    <div ref={rootRef} className="jatra" data-home={isHome} aria-hidden>
      {isHome && opening && <div className="jatra-day" />}
      <div className="jatra-sun" />
      {isHome && <Moonrise />}
      <PatanSkyline />
      {isHome && opening && <PatanSkyline className="jatra-skyline-day" />}

      {isHome && (
        <>
          <div className="jatra-chariot">
            <Chariot />
          </div>
          <div className="jatra-narasimha">
            <Narasimha />
          </div>
          {/* The chariot comes back the other way, turns to face us, and the
              bhoto is shown from it */}
          <div className="jatra-return">
            <Chariot>
              <Bhoto />
            </Chariot>
          </div>
        </>
      )}

      {/* People only on the home page; elsewhere the skyline stands alone */}
      {isHome && (
        <>
          <Crowd />
          <div className="jatra-band">
            <DhimeBand />
          </div>
        </>
      )}
    </div>
  );
};

export default Jatra;
