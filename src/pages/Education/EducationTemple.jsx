import React, { useRef } from "react";
import { useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import "./EducationTemple.css";

const Bell = ({ side }) => (
  <svg className={`edu-bell edu-bell--${side}`} viewBox="0 0 14 26" aria-hidden="true">
    <path d="M7 0v8" stroke="#ffb52e" strokeWidth="1.5" />
    <path d="M7 7c4 0 4 5 4.5 8l1.5 3H1l1.5-3C3 12 3 7 7 7z" fill="#ffb52e" />
    <path d="M7 18v5" stroke="#d9305f" strokeWidth="2.5" />
  </svg>
);

const Gajur = () => (
  <div className="edu-gajur" aria-hidden="true">
    <svg viewBox="0 0 40 46" width="40" height="46">
      <path
        d="M20 0l2.5 9h-5zM17 10h6l1 4h-8zM20 14c8 0 11 6 9 11-1 3-4 4-4 7H15c0-3-3-4-4-7-2-5 1-11 9-11zM11 33h18l3 5H8zM5 39h30l3 7H2z"
        fill="#ffb52e"
      />
      <path d="M15 18c-2 2-2 6 0 9" stroke="#fff3cf" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  </div>
);

const Roof = ({ step, top = false, className = "" }) => (
  <div
    className={`edu-part edu-roof ${top ? "edu-roof--top" : ""} ${className}`}
    style={{ "--step": step }}
    aria-hidden="true"
  >
    {top && <Gajur />}
    <Bell side="left" />
    <Bell side="right" />
    <div className="edu-roof-tiles" />
  </div>
);

const Year = ({ children }) => (
  <span className="inline-block rounded-md bg-(--secondary) px-2.5 py-0.5 text-sm font-bold text-(--on-secondary)">
    {children}
  </span>
);

const Room = ({ edu, step, className = "" }) => (
  <div
    className={`edu-part edu-room flex items-start gap-4 px-4 pt-5 pb-9 sm:px-5 ${className}`}
    style={{ "--step": step }}
  >
    <div className="edu-seal mt-1 h-16 w-16">
      <img src={edu.logo} alt="" />
    </div>
    <div className="min-w-0">
      <Year>{edu.year}</Year>
      <h3 className="mt-2 text-xl font-bold leading-tight text-(--secondary)">{edu.degree}</h3>
      <p className="mt-1 font-medium">{edu.school}</p>
      <p className="text-sm">{edu.desc}</p>
    </div>
  </div>
);

const EducationTemple = ({ featured, rest }) => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const built = useInView(ref, { once: true, amount: 0.25 });

  return (
    <div ref={ref} className="edu-temple" data-built={built}>
      <Roof top step={5} />

      <div
        className="edu-part edu-room edu-room--top flex flex-col gap-5 px-5 pt-6 pb-6 sm:flex-row sm:items-center sm:gap-8 sm:px-8"
        style={{ "--step": 4 }}
      >
        <div className="edu-seal h-24 w-24 sm:h-28 sm:w-28">
          <img src={featured.logo} alt="" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <Year>{featured.year}</Year>
            <span className="text-sm font-bold tracking-widest text-(--accent)">{t("latest")}</span>
          </div>
          <h3 className="mt-2 text-2xl font-bold leading-tight text-(--secondary) sm:text-3xl">
            {featured.degree}
          </h3>
          <p className="mt-2 text-lg font-semibold">{featured.school}</p>
          <p>{featured.desc}</p>
        </div>
      </div>

      <Roof step={3} />

      {/* Side by side under one roof; on phones a storey each */}
      <div className="grid sm:grid-cols-2">
        <Room edu={rest[0]} step={2} />
        <Roof step={2} className="sm:hidden" />
        <Room edu={rest[1]} step={1} />
      </div>

      <div className="edu-part edu-plinth" style={{ "--step": 0 }} aria-hidden="true">
        <div className="edu-lamps">
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} className="edu-lamp" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationTemple;
