import React, { useEffect, useRef, useState } from "react";
import "./Experience.scss";
import { experiences } from "./ExperienceData";
import ExperienceCard from "./ExperienceCard/ExperienceCard";
import { useTranslation } from "react-i18next";
import { YEARS_OF_EXPERIENCE } from "../../data/profile";

const Experience = () => {
  const sectionRef = useRef(null);
  const progressRef = useRef(null);
  const itemRefs = useRef([]);
  const [activeIndices, setActiveIndices] = useState([]);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            setActiveIndices((prev) => [...new Set([...prev, index])]);
          } else {
            setActiveIndices((prev) => prev.filter((i) => i !== index));
          }
        });

        if (progressRef.current && itemRefs.current.length > 0) {
          const firstItemTop = itemRefs.current[0].offsetTop;
          const dotOffset = -32; // adjust this to align with your dot

          if (activeIndices.length > 0) {
            const lastActiveIndex = Math.max(...activeIndices);
            const lastActiveItem = itemRefs.current[lastActiveIndex];
            const lastItemMiddle =
              lastActiveItem.offsetTop + lastActiveItem.offsetHeight / 2;
            const progressHeight = lastItemMiddle - firstItemTop + dotOffset;
            progressRef.current.style.height = `${progressHeight}px`;
          } else {
            progressRef.current.style.height = `0px`;
          }
        }
      },
      {
        threshold: 0.4,
      },
    );

    itemRefs.current.forEach((el) => el && observer.observe(el));

    return () => {
      itemRefs.current.forEach((el) => el && observer.unobserve(el));
    };
  }, [activeIndices]);

  return (
    <div
      className="legible min-w-0 mt-28 mb-20 md:mt-50 md:pl-24 md:mb-50"
      style={{ minHeight: "90vh", display: "flex", alignItems: "center" }}
    >
      <section className="experience-section min-w-0" ref={sectionRef} id="experience">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <h2
            className="
          text-3xl sm:text-4xl md:text-5xl
          font-extrabold leading-tight
          mb-5 md:mb-6
        "
          >
            {t("experience_title_journey")}{" "}
            <span className="bg-(--secondary) bg-clip-text text-transparent">
              {t("experience_title_role")}
            </span>
          </h2>
          <div className="max-w-3xl text-base leading-relaxed sm:text-lg">
            {t("experience_intro", {
              years: YEARS_OF_EXPERIENCE.toLocaleString(
                i18n.language === "np" ? "en-u-nu-deva" : "en",
              ),
            })}
          </div>

          <div className="relative pl-8 md:pl-12 mt-12 md:mt-20">
            <div className="timeline-line">
              <div
                ref={progressRef}
                className="timeline-progress"
                style={{ height: "0px" }}
              />
            </div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  data-index={index}
                  ref={(el) => {
                    if (el) itemRefs.current[index] = el;
                  }}
                  className={`timeline-item ${
                    activeIndices.includes(index) ? "active" : ""
                  }`}
                >
                  <ExperienceCard exp={exp} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Experience;
