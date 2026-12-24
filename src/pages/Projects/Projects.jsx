import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

import { ProjectList } from "./ProjectList";
import ProjectCard from "./ProjectCard";
import ProjectFilter from "./ProjectFilter";
import { AnimatePresence, motion } from "framer-motion";
import TypeWriter from "../../components/TypeWriter/TypeWriter";
import { useHeldScroll } from "./useHeldScroll";

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const { t } = useTranslation();

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return ProjectList;
    return ProjectList.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const { wrapRef, trackRef, x, held, length, moveBy } = useHeldScroll(activeCategory);

  const step = (direction) => {
    const [first, second] = trackRef.current.children;
    if (second) moveBy(direction * (second.offsetLeft - first.offsetLeft), "smooth");
  };

  // Tabbing to a card that is off to the side brings it into view
  const revealCard = ({ target, currentTarget }) => {
    if (!held || !target.matches(":focus-visible")) return;
    const card = currentTarget.getBoundingClientRect();
    const view = trackRef.current.parentElement.getBoundingClientRect();
    if (card.left < view.left) moveBy(card.left - view.left);
    else if (card.right > view.right) moveBy(card.right - view.right);
  };

  return (
    <div
      ref={wrapRef}
      data-held-scroll={length}
      className="w-full"
      style={{ height: held ? `calc(99vh + ${length}px)` : undefined }}
    >
      <div
        className={`w-full flex items-center justify-center px-4 sm:px-6 pt-20 lg:pt-0 lg:[@media(max-height:800px)]:pt-20 ${
          held ? "sticky top-0 h-[99vh]" : "min-h-[99vh]"
        }`}
      >
        <div className="legible w-full min-w-0 relative">
          {/* Header */}
          <h2
            className="
            text-3xl sm:text-4xl md:text-5xl
            font-extrabold leading-tight
            mb-3 md:mb-4
          "
          >
            {t("projects_title_my")}{" "}
            <span className="bg-(--secondary) bg-clip-text text-transparent">
              {t("projects_title_projects")}
            </span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl max-w-2xl leading-relaxed mb-4">
            {t("projects_subtitle")}
          </p>

          {/* Filters + Navigation */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <ProjectFilter active={activeCategory} onChange={setActiveCategory} />

            <div className="flex shrink-0 gap-2 sm:gap-3">
              <button
                onClick={() => step(-1)}
                className="bg-(--primary) text-white rounded-full p-3 font-bold sm:p-2"
                aria-label={t("projects_prev")}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => step(1)}
                className="bg-(--primary) text-white rounded-full p-3 font-bold sm:p-2"
                aria-label={t("projects_next")}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Cards: the page scroll moves them, or a swipe on short windows */}
          <div
            className={held ? "overflow-x-clip" : "overflow-x-auto scrollbar-hide snap-x"}
            onWheel={(e) => {
              // Sideways trackpad swipes
              if (held && Math.abs(e.deltaX) > Math.abs(e.deltaY)) moveBy(e.deltaX);
            }}
          >
            <motion.div
              ref={trackRef}
              data-cards-track
              style={{ x, touchAction: held ? "pan-y" : undefined }}
              className={`flex gap-5 ${held ? "cursor-grab active:cursor-grabbing select-none" : ""}`}
              onPan={held ? (_, info) => moveBy(-info.delta.x) : undefined}
              onDragStartCapture={(e) => e.preventDefault()}
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={`${activeCategory}-${project.title}`}
                  // Snap points only while swiping: held, they would catch the page scroll
                  className={`shrink-0 w-full md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] ${
                    held ? "" : "snap-start"
                  }`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(index * 0.05, 0.3),
                    ease: "easeOut",
                  }}
                  onFocus={revealCard}
                >
                  <ProjectCard
                    project={project}
                    onHover={() => setHoveredProject(project)}
                    onLeave={() => setHoveredProject(null)}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Hover/Description */}
          <AnimatePresence>
            {hoveredProject && (
              <div className="absolute top-0 right-0" key={hoveredProject.title}>
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: "easeOut", delay: 0.15 }}
                >
                  <div className="h-[50px] sm:h-[60px] min-w-[100px] sm:min-w-[150px] w-[100px]">
                    <img
                      src={hoveredProject.companyLogo}
                      alt={hoveredProject.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </motion.div>

                <div className="relative bg-(--highlight) border border-white/5 px-2 sm:px-4 py-0.5 sm:py-1 rounded-xl tracking-tight text-(--on-highlight) text-xs sm:text-sm">
                  <TypeWriter
                    text={[hoveredProject?.description]}
                    typingSpeed={75}
                    pauseDuration={1500}
                    showCursor={true}
                    textColors={["currentColor"]}
                  />
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Projects;
