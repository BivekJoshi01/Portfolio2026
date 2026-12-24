import React, { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FiExternalLink } from "react-icons/fi";
import { Beams } from "../ContactMe/JhyaFrame";
import ProjectFilter from "./ProjectFilter";
import { ProjectList } from "./ProjectList";
import "./ProjectsPage.css";

/* The Projects page: every project at once, each in a carved window. The home
   page keeps the slider (Projects.jsx). */

const Window = ({ project, wide, index }) => {
  const { t } = useTranslation();
  const { title, info, description, img, companyLogo, tags, redirect_url: url } = project;
  // The whole window opens the site; projects without one are plain cards
  const Tag = url ? "a" : "div";
  const link = url ? { href: url, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <Motion.li
      layout
      className={wide ? "md:col-span-2 lg:col-span-3" : ""}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.07, ease: "easeOut" }}
    >
      <Tag {...link} className={`jhya gallery-window ${wide ? "gallery-wide" : ""}`}>
        <Beams />
        <div className="gallery-picture">
          <img src={img} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="gallery-text">
          <span className="gallery-logo">
            <img src={companyLogo} alt="" loading="lazy" />
          </span>
          <h3 className={`font-bold leading-snug ${wide ? "text-2xl lg:text-3xl" : "text-lg sm:text-xl"}`}>
            {title}
          </h3>
          <p className="mt-1 text-sm font-medium text-(--accent)">{info}</p>
          <p className="mt-2 text-sm opacity-75">{description}</p>
          <div className="mt-auto pt-4 flex items-end justify-between gap-3">
            <ul className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <li key={tag} className="gallery-tag">{tag}</li>
              ))}
            </ul>
            {url && (
              <span className="gallery-view">
                {t("projects_view")}
                <FiExternalLink aria-hidden />
              </span>
            )}
          </div>
        </div>
      </Tag>
    </Motion.li>
  );
};

const ProjectsPage = () => {
  const [category, setCategory] = useState("All");
  const { t } = useTranslation();
  const shown = ProjectList.filter((p) => category === "All" || p.category === category);

  // One wide window first keeps the last row full; if one is still left over, widen it too
  const isWide = (i) =>
    category === "All" && (i === 0 || (i === shown.length - 1 && (shown.length - 1) % 3 === 1));

  return (
    <div className="w-full px-4 sm:px-6 pt-28 pb-[18vh]">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-3">
        {t("projects_title_my")}{" "}
        <span className="bg-(--secondary) bg-clip-text text-transparent">
          {t("projects_title_projects")}
        </span>
      </h2>
      <p className="text-base sm:text-lg lg:text-xl max-w-2xl leading-relaxed mb-5">
        {t("projects_subtitle")}
      </p>
      <ProjectFilter active={category} onChange={setCategory} />

      <ul className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project, i) => (
            <Window key={project.title} project={project} index={i} wide={isWide(i)} />
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
};

export default ProjectsPage;
