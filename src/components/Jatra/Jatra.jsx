import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Bhoto from "./Bhoto";
import Chariot from "./Chariot";
import Crowd from "./Crowd";
import DhimeBand from "./DhimeBand";
import Moonrise from "./Moonrise";
import Narasimha from "./Narasimha";
import RiceField from "./RiceField";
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
// The sun takes at least this long to rise, and to go back down, however fast the
// page is scrolled (or snaps) to Bhoto Jatra
const SUNRISE_MS = 3600;
const NIGHTFALL_MS = 1000;
// How far up it is at the music player: just over the horizon
const FIRST_LIGHT = 0.18;

// The bhoto is up 7.5s after the chariot sets off, and is held for a while before
// people go home; at least the second time passes with the last screen in view
const BHOTO_SHOWN_MS = 12000;
const LAST_LOOK_MS = 3500;

// The play takes 5s, and is looked at for as long again before the mist comes
const PLAY_SEEN_MS = 10000;

const presence = (off) => clamp(1.25 - Math.abs(off) * 2.2, 0, 1);

// Two banks of mist passing each other
const Mist = ({ className }) => (
  <div className={`jatra-mist ${className}`}>
    <div className="mist-bank" />
    <div className="mist-bank mist-bank-low" />
  </div>
);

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
    const now = { s: 0, n: 0, band: 0, bhoto: 0, dawn: 0, m: still.matches ? 0 : -1, set: 0, dusk: 0, night: 0, dark: 0, mx: 0, my: 0 };
    const goal = { ...now };
    let frame = 0;
    let last = 0;

    let finaleAt = 0;
    let atEnd = false;
    let homeTimer = 0;
    // Bhoto Jatra over: the crowd goes home, chariot and temples fade, and the rice
    // planting begins. On <html> too, for the photo on the contact form
    const setRopai = (on) => {
      root.toggleAttribute("data-ropai", on);
      document.documentElement.toggleAttribute("data-ropai", on);
    };
    const planHome = () => {
      const finale = root.hasAttribute("data-finale");
      if (!finale) setRopai(false);
      if (!finale || !atEnd) {
        clearTimeout(homeTimer);
        homeTimer = 0;
      } else if (!homeTimer && !root.hasAttribute("data-ropai")) {
        const wait = Math.max(LAST_LOOK_MS, finaleAt + BHOTO_SHOWN_MS - performance.now());
        homeTimer = setTimeout(() => setRopai(true), wait);
      }
    };

    // Kartik Naach over: mist covers it, and only the musicians are left
    let mistTimer = 0;
    const planMist = (watching, left) => {
      if (left) root.removeAttribute("data-after");
      if (!watching) {
        clearTimeout(mistTimer);
        mistTimer = 0;
      } else if (!mistTimer && !still.matches) {
        mistTimer = setTimeout(() => root.setAttribute("data-after", ""), PLAY_SEEN_MS);
      }
    };

    // Behind the words of the hero the crowd and the chariot move slowly
    let slow = false;
    const setPace = (calm) => {
      if (calm === slow) return;
      slow = calm;
      root.querySelectorAll(".jatra-crowd, .jatra-chariot").forEach((part) => {
        const pace = part.matches(".jatra-crowd") ? 0.6 : 0.3;
        part.getAnimations({ subtree: true }).forEach((a) => {
          if (a.effect.getTiming().iterations === Infinity) a.updatePlaybackRate(calm ? pace : 1);
        });
      });
    };

    const tick = (time = performance.now()) => {
      // Same easing per second at any frame rate
      const passed = Math.min(time - last, 120);
      const ease = 1 - Math.exp(-passed / 175);
      last = time;
      let moving = false;
      for (const key in now) {
        const gap = goal[key] - now[key];
        const settled = still.matches || Math.abs(gap) < 0.0008;
        now[key] = settled ? goal[key] : now[key] + (key === "dawn"
          ? clamp(gap * ease, -passed / NIGHTFALL_MS, passed / SUNRISE_MS)
          : gap * ease);
        moving ||= !settled;
        root.style.setProperty(`--${key}`, now[key].toFixed(4));
      }
      setPace(document.documentElement.hasAttribute("data-calm") && now.s < 0.4);
      // Off stage, Narasimha and the fire are not rendered at all
      root.toggleAttribute("data-stage", now.n > 0.01);
      // The play waits for its audience, and starts over once it has been left
      if (now.n > 0.7) root.setAttribute("data-act", "");
      else if (now.n <= 0.01) root.removeAttribute("data-act");
      planMist(now.n > 0.7, now.n <= 0.01);
      root.toggleAttribute("data-band", now.band > 0.01);
      // The chariot sets off once the last screen is in view and the sun is up,
      // and may start over only after it has been left
      if (now.bhoto > 0.6 && now.dawn > 0.5) {
        if (!root.hasAttribute("data-finale")) finaleAt = performance.now();
        root.setAttribute("data-finale", "");
      } else if (now.bhoto <= 0.01) root.removeAttribute("data-finale");
      planHome();
      // Bhoto Jatra is held by day: the sun rises on the way there
      root.toggleAttribute("data-dawn", now.dawn > 0.001);
      document.documentElement.toggleAttribute("data-noon", now.dawn > 0.55);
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
        // On phones the section is taller than the screen: up from its top to its end
        const bhotoStage = page.querySelector("[data-bhoto-stage]");
        const spare = Math.max(0, bhotoStage.offsetHeight / window.innerHeight - 1) / 2;
        goal.bhoto = presence(Math.max(0, Math.abs(offset(bhotoStage)) - spare));
        // The sun shows itself as the music player comes in, waits there, and is
        // up by the time the last screen has arrived
        const arrived = (el) => clamp(1 - el.getBoundingClientRect().top / window.innerHeight, 0, 1);
        goal.dawn = FIRST_LIGHT * arrived(bandStage) + (1 - FIRST_LIGHT) * arrived(bhotoStage);
        atEnd = bhotoStage.getBoundingClientRect().bottom < window.innerHeight * 1.04;
      } else {
        atEnd = false;
        goal.n = goal.band = goal.bhoto = goal.dawn = 0;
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
    window.addEventListener("hero-calm", wake);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(homeTimer);
      clearTimeout(mistTimer);
      root.removeAttribute("data-after");
      setRopai(false);
      paintSky(0, 0, 0);
      document.documentElement.removeAttribute("data-noon");
      document.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("hero-calm", wake);
    };
  }, [pathname]);

  return (
    <div ref={rootRef} className="jatra" data-home={isHome} aria-hidden>
      {isHome && opening && <div className="jatra-day" />}
      <div className="jatra-sun" />
      {isHome && <Moonrise />}
      {isHome && (
        <>
          <div className="jatra-dawn" />
          <div className="jatra-noon" />
          <div className="jatra-sunrise" />
        </>
      )}
      <PatanSkyline />
      {isHome && <PatanSkyline className="jatra-skyline-noon" />}
      {isHome && opening && <PatanSkyline className="jatra-skyline-day" />}

      {isHome && (
        <>
          <div className="jatra-chariot">
            <Chariot />
          </div>
          <Mist className="mist-hero" />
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

      <Mist className="mist-reading" />
      {isHome && (
        <div className="jatra-veil">
          <Mist className="mist-veil" />
        </div>
      )}

      {/* People only on the home page; elsewhere the skyline stands alone */}
      {isHome && (
        <>
          <RiceField />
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
