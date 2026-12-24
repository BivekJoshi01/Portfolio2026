import React, { useState, useEffect } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  PROJECT_COUNT,
  USERS_IMPACTED,
  YEARS_OF_EXPERIENCE,
} from "../../data/profile";

// Main Component
const MyAboutInfo = () => {
  const { t } = useTranslation();

  return (
    <div className="legible w-full">
      {/* Heading */}
      <h2
        className="
          text-3xl sm:text-4xl md:text-5xl
          font-extrabold leading-tight
          mb-5 md:mb-6
        "
      >
        {t("about")}{" "}
        <span className="bg-(--secondary) bg-clip-text text-transparent">
          {t("me")}
        </span>
      </h2>

      {/* Intro */}
      <p
        className="
          text-base sm:text-lg
          leading-relaxed
          mb-6 md:mb-8
          max-w-xl
        "
      >
        {t("hi")}{" "}
        <span className="font-semibold text-(--secondary)">
          {t("myFullName")}
        </span>
        , {t("aboutDesc")}
      </p>

      {/* Quote */}
      <p className="mb-4 text-base font-medium text-(--accent)">
        “{t("aboutObj")}”
      </p>

      {/* Skill Pills */}
      <div
        className="
          flex flex-wrap
          gap-2 sm:gap-3 md:gap-4
          mb-8 md:mb-10
        "
      >
        {[
          "React",
          "Tailwind CSS",
          "TypeScript",
          "UI / UX",
          "REST APIs",
          "Performance",
        ].map((skill) => (
          <span
            key={skill}
            className="
              px-4 sm:px-5
              py-1.5 sm:py-2
              rounded-full
              bg-(--card)
              shadow border
              text-xs sm:text-sm
              font-medium text-(--secondary) dark:text-(--accent)
              hover:scale-105 transition
            "
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Stats Strip */}
      <div
        className="
          flex items-stretch
          gap-2 sm:gap-3
          mb-10 md:mb-12
          bg-(--panel) border border-(--card-border)
          rounded-2xl
          px-3 sm:px-4
          py-5
          shadow
          max-w-lg
        "
      >
        <Stat value={YEARS_OF_EXPERIENCE} suffix="+" label={t("yearExperience")} />
        <Divider />
        <Stat value={PROJECT_COUNT} suffix="+" label={t("project")} />
        <Divider />
        <Stat value={USERS_IMPACTED} suffix="+" label={t("userImpacted")} isLarge />
      </div>

      {/* CTA Buttons */}
      <div
        className="
          flex flex-wrap
          gap-3 sm:gap-4
        "
      >
        <a
          href="#projects"
          className="
            flex-auto sm:flex-none
            px-5 sm:px-8
            py-3.5 sm:py-4
            text-base font-semibold
            bg-(--primary) text-white
            rounded-xl
            shadow-lg
            hover:scale-105
            transition-transform
            text-center
          "
        >
          {t("viewWork")} →
        </a>

        <a
          href="#contact-me"
          className="
            flex-auto sm:flex-none
            px-5 sm:px-8
            py-3.5 sm:py-4
            text-base font-semibold
            bg-(--panel)
            border-2 border-(--secondary)
            rounded-xl
            hover:scale-105
            transition
            text-center
          "
        >
          {t("contactMe")}
        </a>
      </div>
    </div>
  );
};

// Animated Stat Component
const Stat = ({ value, suffix = "", label, isLarge = false }) => {
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (latest) => {
        if (isLarge) {
          const formatted =
            latest >= 1000
              ? `${Math.floor(latest / 1000)}K`
              : Math.floor(latest);
          setDisplay(formatted);
        } else {
          setDisplay(Math.floor(latest));
        }
      },
    });

    return () => controls.stop();
  }, [count, value, isLarge]);

  return (
    <div className="text-center min-w-0 flex-1">
      <motion.div className="text-xl sm:text-2xl font-bold text-(--secondary)">
        {display} {suffix}
      </motion.div>
      <div className="text-xs sm:text-sm">{label}</div>
    </div>
  );
};

// Divider Component
const Divider = () => <div className="w-px bg-gray-300/50" />;

export default MyAboutInfo;
