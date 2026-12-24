import "./ExperienceCard.scss";

const ExperienceCard = ({ exp }) => {
  return (
    <div>
      <h3 className="mb-2 text-lg font-semibold leading-snug sm:text-xl">
        {exp.role} <span className="text-(--secondary)">@ {exp.company}</span>
      </h3>
      <div className="timeline-dot">
        <span className="text-xs">{exp.icon}</span>
      </div>
      <div className="timeline-duration">
        <span className="text-lg">{exp?.startDate}</span> {" - "}
        <span className="text-lg">{exp?.endDate}</span>
        <div className="timeline-logo">
          <img
            src={exp?.companyLogo}
            alt={exp?.company}
            className="w-full h-full object-contain"
          />
        </div>
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <div className="timeline-image" data-alt={`${exp?.role} illustration`}>
          {exp.image ? (
            <img
              src={exp.image}
              alt={exp.role}
              onError={(e) => {
                const target = e.target;
                target.style.display = "none";
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl">
              {exp.icon}
            </div>
          )}
        </div>
        {exp?.image2 ? (
          <div className="timeline-image2">
            <img
              src={exp.image2}
              alt={exp.role}
              onError={(e) => {
                const target = e.target;
                target.style.display = "none";
              }}
            />
          </div>
        ) : null}
      </div>
      <div className="timeline-content">
        <div className="timeline-text">
          <div className="mb-1 font-medium text-(--secondary)">{exp?.location}</div>
          <p>{exp.description}</p>
          <div
            className="
          flex flex-wrap
          gap-2 sm:gap-3 mt-3
        "
          >
            {exp?.skills?.map((skill) => (
              <span
                key={skill}
                className="
              px-4 sm:px-5
              py-1 sm:py-0.8
              rounded-full
              bg-(--card)
              shadow border
              text-xs sm:text-sm
              font-medium text-(--secondary) dark:text-(--accent)
              hover:scale-105 transition
            "
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
