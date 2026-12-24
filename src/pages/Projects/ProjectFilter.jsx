import React from "react";
import { motion as Motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ProjectList } from "./ProjectList";
import "./Projects.css";

const CATEGORY_KEYS = {
  All: "projects_filter_all",
  Fintech: "projects_filter_fintech",
  Enterprise: "projects_filter_enterprise",
  Web: "projects_filter_web",
  "E-commerce": "projects_filter_ecommerce",
};
const CATEGORIES = ["All", ...new Set(ProjectList.map((p) => p.category))];

const ProjectFilter = ({ active, onChange }) => {
  const { t } = useTranslation();
  return (
    <div className="project-tabs flex w-fit min-w-0 gap-1 overflow-x-auto scrollbar-hide" role="tablist" aria-label="Project categories">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          type="button"
          onClick={() => onChange(cat)}
          role="tab"
          aria-selected={active === cat}
          className="relative shrink-0 rounded-full px-3 py-2 text-sm sm:py-1.5 font-semibold transition-colors"
        >
          {active === cat && (
            <Motion.span
              layoutId="project-filter-pill"
              className="project-pill absolute inset-0 rounded-full"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <span className="relative z-10">{t(CATEGORY_KEYS[cat])}</span>
        </button>
      ))}
    </div>
  );
};

export default ProjectFilter;
