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
      <div className="flex flex-wrap gap-2 mb-8">
        {[
          "React",
          "Tailwind CSS",
          "TypeScript",
          "UI / UX",
          "REST APIs",
          "Performance",
        ].map((skill) => (
          <span key={skill} className="about-chip">
            {skill}
          </span>
        ))}
      </div>

      {/* Stats Strip */}
      <div className="about-panel mb-8 md:mb-10 max-w-lg">
        <div className="flex items-stretch gap-2 sm:gap-3 px-3 sm:px-4 py-5">
          <Stat value={YEARS_OF_EXPERIENCE} suffix="+" label={t("yearExperience")} />
          <Divider />
          <Stat value={PROJECT_COUNT} suffix="+" label={t("project")} />
          <Divider />
          <Stat value={USERS_IMPACTED} suffix="+" label={t("userImpacted")} isLarge />
        </div>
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
          className="about-button about-button-main"
        >
          {t("viewWork")} →
        </a>

        <a
          href="#contact-me"
          className="about-button"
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
      <motion.div className="text-2xl sm:text-3xl font-bold text-(--accent)">
        {display}{suffix}
      </motion.div>
      <div className="text-xs sm:text-sm">{label}</div>
    </div>
  );
};

// Divider Component
const Divider = () => <div className="w-px bg-(--brass)/30" />;

export default MyAboutInfo;
