import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useMotionValue } from "framer-motion";

// Page scroll per pixel the cards move sideways: the same speed as the page
const PACE = 1;
// The scene behind picks up again this long after the last scroll
const REST_MS = 180;
// Shorter windows cannot fit the whole section, so there the cards are swiped
const TALL_ENOUGH = "(min-height: 600px)";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const pageOf = (el) => el.closest(".overflow-y-scroll");

/* Holds a section on screen while the page scroll moves its track sideways.
   `wrap` is as tall as the screen plus `length`; its child sticks to the top. */
export const useHeldScroll = (resetKey) => {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const x = useMotionValue(0);
  const [distance, setDistance] = useState(0);
  const [held, setHeld] = useState(() => window.matchMedia(TALL_ENOUGH).matches);
  const length = held ? Math.round(distance * PACE) : 0;

  useEffect(() => {
    const query = window.matchMedia(TALL_ENOUGH);
    const onChange = () => setHeld(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const measure = () => setDistance(track.scrollWidth - track.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [resetKey]);

  // How far the page has scrolled into the section
  const passed = useCallback(() => {
    const wrap = wrapRef.current;
    return pageOf(wrap).getBoundingClientRect().top - wrap.getBoundingClientRect().top;
  }, []);

  useLayoutEffect(() => {
    const update = () => {
      x.set(length ? -clamp(passed() / length, 0, 1) * distance : 0);
    };
    update();
    const page = pageOf(wrapRef.current);
    const root = document.documentElement;
    let lastTop = page.scrollTop;
    let down = true;
    let restTimer;

    const rest = () => root.removeAttribute("data-cards-moving");
    const onScroll = () => {
      update();
      if (page.scrollTop !== lastTop) down = page.scrollTop > lastTop;
      lastTop = page.scrollTop;
      // Snapping would drag a fast scroll back to the last card, so it is off
      // from the first card until the next section has arrived
      const at = passed();
      const inside = length > 0 && at > 1 && at < length + page.clientHeight - 1;
      page.style.scrollSnapType = inside ? "none" : "";
      if (inside) {
        root.setAttribute("data-cards-moving", "");
        clearTimeout(restTimer);
        restTimer = setTimeout(rest, REST_MS);
      }
    };
    // Stopped between the last card and the next section: finish the move, always
    // the way the visitor was going
    const onScrollEnd = () => {
      const over = passed() - length;
      if (!length || over <= 2 || over >= page.clientHeight - 1) return;
      if (!window.matchMedia("(min-width: 1024px)").matches) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const next = wrapRef.current.parentElement.nextElementSibling;
      const by = down
        ? next.getBoundingClientRect().top - page.getBoundingClientRect().top
        : -over;
      page.scrollBy({ top: by, behavior: still ? "auto" : "smooth" });
    };
    page.addEventListener("scroll", onScroll, { passive: true });
    page.addEventListener("scrollend", onScrollEnd);
    return () => {
      page.removeEventListener("scroll", onScroll);
      page.removeEventListener("scrollend", onScrollEnd);
      clearTimeout(restTimer);
      rest();
      page.style.scrollSnapType = "";
    };
  }, [distance, length, passed, x]);

  // Another set of cards starts from its first one
  const shownKey = useRef(resetKey);
  useLayoutEffect(() => {
    if (shownKey.current === resetKey) return;
    shownKey.current = resetKey;
    trackRef.current.parentElement.scrollLeft = 0;
    if (passed() > 0) pageOf(wrapRef.current).scrollTop -= passed();
  }, [resetKey, passed]);

  // Move the cards by some pixels, through whichever scroller is in charge
  const moveBy = useCallback(
    (pixels, behavior = "auto") => {
      if (!held) {
        trackRef.current.parentElement.scrollBy({ left: pixels, behavior });
      } else if (length) {
        // Stay inside the section at either end
        const top = clamp(passed() + pixels * PACE, 0, length) - passed();
        pageOf(wrapRef.current).scrollBy({ top, behavior });
      }
    },
    [held, length, passed],
  );

  return { wrapRef, trackRef, x, held, length, moveBy };
};
