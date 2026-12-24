import React from "react";
import TechnicalSkillsDetail from "./TechnicalSkillsDetail";
import { YEARS_OF_EXPERIENCE } from "../../data/profile";
import "./AboutMe.css";

const AboutMoreInfo = () => {
  return (
    <div className="legible px-5 sm:px-6 grid lg:grid-cols-2 gap-6 mb-10">
      <div className="about-panel">
        <div className="px-5 sm:px-7 pt-6">
        <h2
          className="
          text-2xl sm:text-3xl md:text-4xl
          font-extrabold leading-tight
          mb-3 md:mb-4
          bg-(--secondary) bg-clip-text text-transparent
        "
        >
          Summary
        </h2>
        <p
          className="
          text-base sm:text-lg
          leading-relaxed
          mb-6 md:mb-8
        "
        >
          I am a Technology Specialist with a passion for frontend development.
          I have a Bachelor degree in Information Management (BIM) and over{" "}
          {YEARS_OF_EXPERIENCE} years of experience in building responsive and
          user friendly websites.
          I have good skills in React JS, API integration, UI design, and Figma.
          I enjoy learning new technologies and solving challenging problems.
        </p>
        </div>
      </div>
      <div className="about-panel">
        <div className="px-5 sm:px-7 pt-6">
        <h2
          className="
          text-2xl sm:text-3xl md:text-4xl
          font-extrabold leading-tight
          mb-3 md:mb-4
        "
        >
          Career{" "}
          <span className="bg-(--secondary) bg-clip-text text-transparent">
            Objective
          </span>
        </h2>
        <p
          className="
          text-base sm:text-lg
          leading-relaxed
          mb-6 md:mb-8
        "
        >
          To be a part of the firm where I can devote myself fully and joyfully
          give best of my talent and skill to become its strong assets. To
          secure further learning with the IT Domain, where I can utilize my
          skills and training background to the maximum.
        </p>
        </div>
      </div>
      <div className="about-panel lg:col-span-2">
        <div className="px-5 sm:px-7 pt-6">
        <h2
          className="
          text-2xl sm:text-3xl md:text-4xl
          font-extrabold leading-tight
          mb-3 md:mb-4
        "
        >
          Technical{" "}
          <span className="bg-(--secondary) bg-clip-text text-transparent">
            Skills
          </span>
        </h2>
        <TechnicalSkillsDetail />
        </div>
      </div>
    </div>
  );
};

export default AboutMoreInfo;
