import React from "react";
import useEducationData from "./EducationData";

const Strength = () => {
  const { strengthsList } = useEducationData();

  return (
    <div
      style={{ backgroundColor: "var(--panel)" }}
      className="
      border border-(--card-border) border-t-4 border-t-(--secondary)
      rounded-2xl
      shadow-[0_8px_32px_0_rgba(26,21,69,0.35)]
      mx-auto overflow-hidden
      p-[1.2px] md:p-[1.5px]
  "
    >
      <div
        className="
        p-4 sm:p-6 md:p-8
        space-y-3 md:space-y-2
      "
      >
        {/* Title */}
        <h3
          className="
          text-xl sm:text-2xl
          font-semibold
          text-(--secondary)
        "
        >
          Core Strengths
        </h3>

        {/* List */}
        <ul
          className="
          space-y-3 sm:space-y-4
        "
        >
          {strengthsList?.map((skill, i) => (
            <li
              key={i}
              className="
              flex items-start sm:items-center
              gap-3 sm:gap-4
            "
            >
              <svg viewBox="-10 -10 20 20" className="mt-0.5 h-5 w-5 shrink-0 sm:mt-0" aria-hidden="true">
                {[0, 45, 90, 135].map((turn) => (
                  <ellipse key={turn} rx="9.5" ry="3.6" fill="#ff9a1f" transform={`rotate(${turn})`} />
                ))}
                <circle r="4" fill="#ffd35c" />
              </svg>
              <span
                className="
                text-sm sm:text-base
                leading-relaxed
              "
              >
                {skill}
              </span>
            </li>
          ))}
        </ul>

        {/* Quote */}
        <p
          className="
          text-sm
          italic
          border-t
          pt-3 sm:pt-4
        "
        >
          “Learning builds a foundation no one can take away.”
        </p>
      </div>
    </div>
  );
};

export default Strength;
