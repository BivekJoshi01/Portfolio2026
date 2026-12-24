import React, { useMemo } from "react";
import { motion } from "framer-motion";
import TypeWriter from "../../../components/TypeWriter/TypeWriter";
import NamePlate from "../../../components/NamePlate/NamePlate";
import { useTranslation } from "react-i18next";
import { LINKEDIN_URL } from "../../../data/profile";
import "./MyInfo.css";

const FLOAT_CONFIG = [
  { x: [0, 15], y: [0, 10], duration: 3 },
  { x: [0, -20], y: [0, 40], duration: 4 },
  { x: [0, 30], y: [0, -25], duration: 5 },
];

const TYPEWRITER_TEXTS = [
  "Frontend Developer",
  "Mern Stack Developer",
  "Modern Web Design",
];

// Turn of a line in the opening, see HeroIntro.css
const turn = (i) => ({ "--i": i });

const MyInfo = () => {
  const { t } = useTranslation();

  const floatVariant = useMemo(
    () => (xRange, yRange, duration) => ({
      animate: {
        x: xRange,
        y: yRange,
        transition: {
          duration,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        },
      },
    }),
    []
  );

  return (
    <div className="legible relative flex flex-col justify-center gap-5 overflow-visible px-4 pt-14 pb-2 md:gap-8 md:py-16 lg:[@media(max-height:800px)]:gap-5 lg:[@media(max-height:800px)]:pb-6">
      {/* Floating: greeting tag */}
      <motion.div
        variants={floatVariant(FLOAT_CONFIG[0].x, FLOAT_CONFIG[0].y, FLOAT_CONFIG[0].duration)}
        animate="animate"
        style={turn(5)}
        className="hero-line myinfo-greeting absolute left-4 top-0 md:left-10 z-10 rounded-full border px-4 py-1.5 text-xs uppercase tracking-widest backdrop-blur-md"
      >
        {t("greeting")}
      </motion.div>

      {/* Floating: CV link */}
      <motion.a
        href="/#/cv.pdf"
        target="_blank"
        rel="noopener noreferrer"
        variants={floatVariant(FLOAT_CONFIG[1].x, FLOAT_CONFIG[1].y, FLOAT_CONFIG[1].duration)}
        animate="animate"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.98 }}
        style={turn(6)}
        className="hero-line myinfo-link absolute right-20 top-20 z-20 hidden cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold shadow-md backdrop-blur-sm transition-shadow duration-300 lg:block"
      >
        {t("viewCv")}
      </motion.a>

      {/* Floating: LinkedIn link */}
      <motion.a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        variants={floatVariant(FLOAT_CONFIG[2].x, FLOAT_CONFIG[2].y, FLOAT_CONFIG[2].duration)}
        animate="animate"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.98 }}
        style={turn(7)}
        className="hero-line myinfo-link absolute bottom-51 lg:[@media(max-height:800px)]:bottom-38 left-60 z-20 hidden cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold shadow-md backdrop-blur-sm transition-shadow duration-300 lg:block"
      >
        LinkedIn Profile
      </motion.a>

      {/* Main heading */}
      <div className="relative z-0 space-y-2">
        <h1 style={turn(0)} className="hero-line myinfo-heading text-6xl font-black tracking-tight sm:text-7xl md:text-8xl">
          {t("hello")}
          <span className="myinfo-heading-accent italic">.</span>
        </h1>
        <h2 style={turn(1)} className="hero-line myinfo-muted ml-2 text-xl font-medium uppercase md:text-2xl tracking-[0.3em]">
          {t("I")}
        </h2>
      </div>

      <div style={turn(2)} className="hero-line relative z-10 -ml-2">
        <NamePlate />
      </div>

      {/* TypeWriter block */}
      <div style={turn(3)} className="hero-line group relative max-w-fit md:mt-4">
        <div className="myinfo-typewriter-inner relative rounded-xl px-4 py-2 text-lg font-semibold tracking-tight md:text-xl">
          <TypeWriter
            text={TYPEWRITER_TEXTS}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor={true}
          />
        </div>
      </div>

      {/* Tagline & quote */}
      <div style={turn(4)} className="hero-line myinfo-quote-border space-y-3 pl-4 md:mt-6 md:space-y-4">
        <p className="myinfo-muted max-w-[58vw] text-base font-semibold sm:max-w-none md:text-lg">
          React Enthusiast <span className="myinfo-tagline-accent">⚛️</span> | Next.js Explorer
        </p>
        {/* Narrow enough to leave the Jatra chariot its own space */}
        <p className="myinfo-muted max-w-[58vw] leading-relaxed font-medium italic sm:max-w-100">
          "{t("motto")}"
        </p>
      </div>

      {/* Small screens: static links, no room for the floating ones */}
      <div style={turn(5)} className="hero-line flex flex-wrap gap-3 lg:hidden">
        <a
          href="/#/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="myinfo-link rounded-full px-5 py-3 text-sm font-semibold"
        >
          {t("viewCv")}
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="myinfo-link rounded-full px-5 py-3 text-sm font-semibold"
        >
          LinkedIn Profile
        </a>
      </div>
    </div>
  );
};

export default MyInfo;
