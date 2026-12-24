import React, { Suspense, useRef, useState, useEffect } from "react";
import NavAppBar from "../components/NavAppBar/NavAppBar";
import InnerLoader from "../components/Loader/InnerLoader";
import { Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

const LandLayout = () => {
  const scrollContainerRef = useRef(null);
  const [showNav, setShowNav] = useState(true);
  const lastScroll = useRef({ target: null, top: 0 });
  const { pathname } = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const handleScroll = ({ target }) => {
      // Ignore small nested scrollers (playlist, textarea, ...)
      if (target.clientHeight < window.innerHeight * 0.9) return;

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
    return () => el.removeEventListener("scroll", handleScroll, true);
  }, []);

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0 });
    lastScroll.current = { target: null, top: 0 };
    setShowNav(true);
  }, [pathname]);

  return (
    <div
      ref={scrollContainerRef}
      className="w-full h-screen mx-auto overflow-y-scroll scrollbar-hide"
    >
      {/* Sticky animated navbar */}
      <div className="flex items-center justify-center">
        <div className="fixed top-0 z-50 w-full max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {showNav && (
              <motion.div
                key="navbar"
                initial={{
                  y: -120,
                  opacity: 0,
                  scale: 0.9,
                  filter: "blur(6px)",
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                exit={{
                  y: -80,
                  opacity: 0,
                  scale: 0.95,
                  filter: "blur(4px)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                  mass: 0.8,
                }}
                // className="bg-amber-300/80 p-1 mt-1 rounded-xl shadow-xl"
                className="p-1"
              >
                <NavAppBar />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Page Content — local boundary keeps the navbar up while a page chunk loads */}
      <div className="min-h-screen flex items-center max-w-7xl mx-auto">
        <Suspense fallback={<InnerLoader />}>
          <Outlet />
        </Suspense>
      </div>

      <div className="px-16 pb-2 text-center text-sm sm:text-base">
        {t("footer_email")} | {t("footer_location")}
      </div>
    </div>
  );
};

export default LandLayout;
