import { useEffect } from "react";
import "./HeroIntro.css";

/* The opening of the home page runs while <html> has data-intro: "wait" while the
   page loads, then "play". Only a fresh load on the home page sets it, so coming
   back to the page shows everything at once. */

const root = document.documentElement;
const introAnimations = () =>
  document.getAnimations().filter((a) => a.animationName?.startsWith("hero-"));

// Before the first render. False where the plain loader is shown instead
export const prepareHeroIntro = () => {
  const onHome = /^#?\/?$/.test(window.location.hash);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!onHome || still) return false;
  root.dataset.intro = "wait";
  return true;
};

export const startHeroIntro = () => {
  // Gone if the visitor has already moved on to another page
  if (root.dataset.intro) root.dataset.intro = "play";
};

export const useHeroIntro = () => {
  useEffect(() => {
    if (!root.hasAttribute("data-intro")) return;

    // Settles too when the visitor leaves the page halfway
    Promise.allSettled(introAnimations().map((a) => a.finished)).then(() =>
      root.removeAttribute("data-intro"),
    );

    // Whoever scrolls, clicks or types does not want to wait: play the rest fast
    const hurry = () => {
      if (root.dataset.intro === "play")
        introAnimations().forEach((a) => a.updatePlaybackRate(5));
    };
    const events = ["wheel", "touchmove", "pointerdown", "keydown"];
    events.forEach((name) => window.addEventListener(name, hurry, { passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, hurry));
  }, []);
};
