import React from "react";
import { useTranslation } from "react-i18next";
import { FiExternalLink } from "react-icons/fi";
import "./Projects.css";

// The brocade tells the kind of project
const CLOTH = {
  Fintech: "#7d2430",
  Web: "#28325f",
  Enterprise: "#2f4d2e",
  "E-commerce": "#7a480e",
};

const ProjectCard = ({ project, onHover, onLeave }) => {
  const { t } = useTranslation();
  const { title, info, description, img, category, redirect_url: url } = project;

  return (
    <div
      className="paubha"
      style={{ "--cloth": CLOTH[category] ?? CLOTH.Fintech }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <span className="paubha-rod" aria-hidden />
      <div className="paubha-cloth">
        <div className="paubha-picture">
          {/* Tall screenshots: unpacked in the background, not in the middle of a scroll */}
          <img src={img} alt={title} decoding="async" />
        </div>
        <div className="paubha-text">
          <div className="min-w-0">
            <h3 className="text-lg sm:text-xl font-bold leading-snug">{title}</h3>
            <p className="text-sm text-(--accent)">{info || description}</p>
          </div>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="paubha-view"
              aria-label={`${t("projects_view")}: ${title}`}
            >
              {t("projects_view")}
              <FiExternalLink aria-hidden />
            </a>
          )}
        </div>
      </div>
      <span className="paubha-rod" aria-hidden />
    </div>
  );
};

export default ProjectCard;
