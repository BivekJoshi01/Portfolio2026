import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useMotionValue } from "framer-motion";

// Page scroll per pixel the cards move sideways
const PACE = 0.7;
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
    page.addEventListener("scroll", update, { passive: true });
    return () => page.removeEventListener("scroll", update);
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
