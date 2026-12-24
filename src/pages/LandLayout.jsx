import React, { Suspense, useRef, useState, useEffect } from "react";
import NavAppBar from "../components/NavAppBar/NavAppBar";
import InnerLoader from "../components/Loader/InnerLoader";
import Jatra from "../components/Jatra/Jatra";
import { Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CONTACT_EMAIL } from "../data/profile";

// How long scrolling must pause before the navbar comes back
const REST_MS = 350;

const LandLayout = () => {
  const scrollContainerRef = useRef(null);
  const [showNav, setShowNav] = useState(true);
  const lastScroll = useRef({ target: null, top: 0 });
  const { pathname } = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    let restTimer;

    const handleScroll = ({ target }) => {
      // Ignore small nested scrollers (playlist, textarea, ...)
      if (target.clientHeight < window.innerHeight * 0.9) return;

      clearTimeout(restTimer);
      restTimer = setTimeout(() => setShowNav(true), REST_MS);

      const current = target.scrollTop;
      const last = lastScroll.current;
      const previous = last.target === target ? last.top : 0;

      // Near the top the navbar is always visible
      if (current <= 60) {
        setShowNav(true);
      } else {
        // Ignore tiny moves: scroll snapping settles a few px backwards, which
        // would otherwise read as a change of direction
        if (Math.abs(current - previous) < 24) return;
        // Hide when scrolling down, show when scrolling up
        setShowNav(current < previous);
      }

      lastScroll.current = { target, top: current };
    };

    // Capture phase: the home page scrolls inside its own container
    el.addEventListener("scroll", handleScroll, true);
    return () => {
      clearTimeout(restTimer);
      el.removeEventListener("scroll", handleScroll, true);
    };
  }, []);

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0 });
    lastScroll.current = { target: null, top: 0 };
    setShowNav(true);
  }, [pathname]);

  // Already on the home page the route does not change, so scroll it here.
  // Home scrolls inside its own container as well as this one.
  const scrollToTop = () => {
    const page = scrollContainerRef.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    [page, page?.querySelector("[data-page-scroll]")].forEach((el) =>
      el?.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" }),
    );
  };

  return (
    <div
      ref={scrollContainerRef}
      className="w-full h-screen mx-auto overflow-y-scroll scrollbar-hide"
    >
      <Jatra />

      {/* Sticky animated navbar */}
      <div className="flex items-center justify-center">
        <div className="hero-stage fixed top-0 z-50 w-full max-w-7xl mx-auto">
          {/* Always mounted: an exit animation interrupted by a quick return
              could leave the bar stuck off screen */}
          <div
            inert={!showNav}
            className={`isolate p-1 transition duration-300 ease-out starting:-translate-y-28 starting:opacity-0 ${
              showNav ? "" : "-translate-y-28 opacity-0"
            }`}
          >
            {/* Dark fade, so the bar stays readable over page content */}
            <div
              aria-hidden
              className="hero-nav-shade pointer-events-none absolute top-0 left-1/2 -z-10 h-28 w-screen -translate-x-1/2"
              style={{
                background:
                  "linear-gradient(rgba(13, 8, 20, 0.96) 50%, rgba(13, 8, 20, 0.75) 75%, transparent)",
              }}
            />
            <NavAppBar onLogoClick={scrollToTop} />
          </div>
        </div>
      </div>

      {/* Page Content — local boundary keeps the navbar up while a page chunk loads */}
      <div className="min-h-screen flex items-center max-w-7xl mx-auto">
        <Suspense fallback={<InnerLoader />}>
          <Outlet />
        </Suspense>
      </div>

      <div className="px-16 pb-2 text-center text-sm sm:text-base">
        {t("footer_email", { email: CONTACT_EMAIL })} | {t("footer_location")}
      </div>
    </div>
  );
};

export default LandLayout;
