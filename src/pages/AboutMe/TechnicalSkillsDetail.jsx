import React from "react";
import { techItems } from "../TechnologyUsed/TechItemList";

const TechnicalSkillsDetail = () => {
  return (
    <ul className="flex flex-wrap gap-2 sm:gap-3 mb-10">
      {techItems.map(({ name }) => (
        <li
          key={name}
          className="rounded-full border border-(--card-border) bg-(--card) px-4 py-1.5 text-sm sm:text-base"
        >
          {name}
        </li>
      ))}
    </ul>
  );
};

export default TechnicalSkillsDetail;
