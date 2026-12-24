import React from "react";
import { useTranslation } from "react-i18next";
import { LINKEDIN_URL } from "../../../data/profile";
import "./MyInfo.css";

// Turn of a line in the opening, see HeroIntro.css
const turn = (i) => ({ "--i": i });

/* Name, role and one button are what a visitor should leave with; everything
   else here is quieter on purpose. */
const MyInfo = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className="legible myinfo">
      <p style={turn(0)} className="hero-line text-xl font-medium text-(--nav-text-muted) md:text-2xl">
        {t("hello")}, {t("I")}
      </p>

      <h1 lang={i18n.language === "np" ? "ne" : "en"} style={turn(1)} className="hero-line myinfo-name">
        {t("myName")}
        <span className="text-(--accent)">.</span>
      </h1>

      <p style={turn(2)} className="hero-line myinfo-role">
        {t("role")}
      </p>

      {/* Narrow enough to leave the Jatra chariot its own space */}
      <p style={turn(3)} className="hero-line mt-4 max-w-[62vw] text-base leading-relaxed text-(--text) sm:max-w-100 md:text-lg">
        {t("motto")}
      </p>

      <div style={turn(4)} className="hero-line mt-7 flex flex-wrap items-center gap-3">
        <a href="#/projects" className="myinfo-button myinfo-button-main">
          {t("viewWork")}
        </a>
        <a href="/#/cv.pdf" target="_blank" rel="noopener noreferrer" className="myinfo-button">
          {t("viewCv")}
        </a>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="myinfo-quiet">
          LinkedIn
        </a>
      </div>
    </div>
  );
};

export default MyInfo;
