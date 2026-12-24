import { useEffect } from "react";

/* After the opening the square is never quite still: for a while people drift off and
   leave a gap, then others fill it again. Who, where and how many is up to chance. */

const FEWEST = 0.4; // of the people on the screen
const root = document.documentElement;
const between = (from, to) => from + Math.random() * (to - from);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// `people` are the { x } of the .crowd-homeward elements, in the same order
export const useComingAndGoing = (svgRef, people, ground) => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const svg = svgRef.current;
    const crowd = [...svg.querySelectorAll(".crowd-homeward")].map((el, i) => ({
      el,
      x: people[i].x,
      state: "here",
    }));
    let timer;
    let share = 1;
    let gap = 0;
    let changeAt = 0;

    const walk = (person, leaving, { left, right }) => {
      const { el, x } = person;
      const nearer = x < (left + right) / 2 ? -1 : 1;
      const way = Math.random() < 0.9 ? nearer : -nearer;
      const distance = (way < 0 ? x - left : right - x) + 110;
      const duration = (distance / between(55, 85)) * 1000;
      const off = `${way * distance}px 0`;

      person.state = "walking";
      el.style.visibility = "";
      const before = person.move;
      person.move = el.animate(
        { translate: leaving ? ["0 0", off] : [off, "0 0"] },
        { duration, easing: leaving ? "cubic-bezier(0.3, 0, 0.6, 0.6)" : "cubic-bezier(0.4, 0.4, 0.7, 1)", fill: "both" },
      );
      before?.cancel();
      // Added to the transform, which is taken by the walk home in Jatra.css
      const steps = Math.max(2, Math.round(duration / 1200));
      person.step = el.animate(
        { transform: ["translateY(0)", "translateY(-4px)", "translateY(0)"] },
        { duration: duration / steps, iterations: steps, easing: "ease-in-out", composite: "add" },
      );
      person.move.onfinish = () => {
        person.state = leaving ? "gone" : "here";
        // The page may scroll on and bring this spot into view
        if (leaving) el.style.visibility = "hidden";
        else person.move.cancel();
      };
    };

    const tick = () => {
      timer = setTimeout(tick, between(600, 1700));
      const busy = root.hasAttribute("data-intro") || svg.closest("[data-ropai], [data-after]");
      if (busy || document.hidden) return;

      // The part of the drawing on the screen now
      const box = svg.getBoundingClientRect();
      const scale = box.height / ground;
      const view = { left: -box.left / scale, right: (window.innerWidth - box.left) / scale };
      const near = crowd.filter(({ x }) => x > view.left - 30 && x < view.right + 30);
      if (!near.length) return;

      const now = performance.now();
      if (now > changeAt) {
        // Thin and full take turns, each time by a different amount
        share = share > 0.75 ? between(FEWEST, 0.65) : between(0.85, 1);
        gap = between(view.left, view.right);
        changeAt = now + between(22000, 34000);
      }

      const here = near.filter(({ state }) => state === "here");
      const gone = near.filter(({ state }) => state === "gone");
      const extra = near.length - gone.length - Math.round(near.length * share);
      const leaving = extra > 0;
      const from = leaving ? here : gone;
      const count = Math.min(Math.abs(extra), from.length, Math.ceil(near.length / 28));
      for (let i = 0; i < count; i++) {
        // Of a few, the one closest to the gap: some places empty more than others
        const person = [pick(from), pick(from), pick(from)].sort(
          (a, b) => Math.abs(a.x - gap) - Math.abs(b.x - gap),
        )[0];
        if (person.state !== "walking") walk(person, leaving, view);
      }
    };
    timer = setTimeout(tick, 1000);

    return () => {
      clearTimeout(timer);
      crowd.forEach(({ el, move, step }) => {
        move?.cancel();
        step?.cancel();
        el.style.visibility = "";
      });
    };
  }, [svgRef, people, ground]);
};
