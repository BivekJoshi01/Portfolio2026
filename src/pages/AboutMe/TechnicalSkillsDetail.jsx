import React from "react";
import { techItems } from "../TechnologyUsed/TechItemList";

const TechnicalSkillsDetail = () => {
  return (
    <ul className="flex flex-wrap gap-2 sm:gap-3 mb-7">
      {techItems.map(({ name }) => (
        <li
          key={name}
          className="about-chip"
        >
          {name}
        </li>
      ))}
    </ul>
  );
};

export default TechnicalSkillsDetail;
