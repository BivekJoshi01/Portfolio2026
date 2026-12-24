import React, { useEffect, useRef, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView } from "framer-motion";
import { Code2, Briefcase, FolderGit2, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  PROJECT_COUNT,
  USERS_IMPACTED,
  YEARS_OF_EXPERIENCE,
} from "../../data/profile";
import "./Stats.css";

const STATS = [
  { key: "stats_years_experience", value: YEARS_OF_EXPERIENCE, suffix: "+", icon: Briefcase },
  { key: "stats_projects_shipped", value: PROJECT_COUNT, suffix: "+", icon: FolderGit2 },
  { key: "userImpacted", value: USERS_IMPACTED / 1000, suffix: "K+", icon: Users },
  { key: "stats_technologies", value: 20, suffix: "+", icon: Code2 },
];

const Counter = ({ to, suffix = "", duration = 1600, run }) => {
  const [n, setN] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!run || startedRef.current) return;
    startedRef.current = true;
    const start = performance.now();
    let frame;
    const step = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(to * eased));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [run, to, duration]);

  return (
    <span>
      {n}
      {suffix}
    </span>
  );
};

const StatsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const { t } = useTranslation();

  return (
    <section
      ref={ref}
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-10"
      aria-label={t("stats_title")}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
        {STATS.map((s, i) => {
          const Icon = s.icon;
          const label = t(s.key);
          return (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className="stat"
            >
              <div className="stat-number">
                <Counter to={s.value} suffix={s.suffix} run={inView} />
              </div>
              <div className="flex items-start gap-2 text-sm sm:text-base leading-snug">
                <Icon size={16} className="mt-0.5 shrink-0 text-(--brass)" aria-hidden />
                {label}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default StatsSection;
