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

/* The scene has its moment first. When the words come in it dims and slows down
   behind them: data-calm, see Jatra.css and setPace in Jatra.jsx */
const calmDown = () => {
  root.toggleAttribute("data-calm", true);
  window.dispatchEvent(new Event("hero-calm"));
};

export const useHeroIntro = () => {
  useEffect(() => {
    if (!root.hasAttribute("data-intro")) {
      calmDown();
      return () => root.removeAttribute("data-calm");
    }
    const onWords = ({ animationName }) => {
      if (animationName === "hero-rise") calmDown();
    };
    document.addEventListener("animationstart", onWords);

    // Settles too when the visitor leaves the page halfway
    let left = false;
    Promise.allSettled(introAnimations().map((a) => a.finished)).then(() => {
      root.removeAttribute("data-intro");
      if (!left) calmDown();
    });

    // Whoever scrolls does not want to wait: play the rest fast, but nobody runs to
    // the square. A click or a key may only be for the music, so those change nothing
    const hurry = () => {
      if (root.dataset.intro === "play")
        introAnimations().forEach((a) =>
          a.updatePlaybackRate(/come|step/.test(a.animationName) ? 1.5 : 5));
    };
    const events = ["wheel", "touchmove"];
    events.forEach((name) => window.addEventListener(name, hurry, { passive: true }));
    return () => {
      left = true;
      root.removeAttribute("data-calm");
      document.removeEventListener("animationstart", onWords);
      events.forEach((name) => window.removeEventListener(name, hurry));
    };
  }, []);
};
