import React, { useRef, useEffect, useMemo, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Mousewheel } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ProjectList } from "./ProjectList";
import ProjectCard from "./ProjectCard";
import ProjectFilter from "./ProjectFilter";
import { AnimatePresence, motion } from "framer-motion";
import TypeWriter from "../../components/TypeWriter/TypeWriter";

const Projects = () => {
  const swiperRef = useRef(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const { t } = useTranslation();

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return ProjectList;
    return ProjectList.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (swiperRef.current?.swiper) {
      swiperRef.current.swiper.update();
      swiperRef.current.swiper.slideTo(0, 0);
    }
  }, [activeCategory]);

  useEffect(() => {
    if (swiperRef.current) swiperRef.current.swiper.update();
  }, []);

  return (
    <div className="w-full flex justify-center px-4 sm:px-6">
      <div className="w-full relative">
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
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <ProjectFilter active={activeCategory} onChange={setActiveCategory} />

          <div className="flex gap-2 sm:gap-3">
            <button
              onClick={() => swiperRef.current?.swiper?.slidePrev()}
              className="bg-(--primary) text-white rounded-full p-2 font-bold"
              aria-label={t("projects_prev")}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => swiperRef.current?.swiper?.slideNext()}
              className="bg-(--primary) text-white rounded-full p-2 font-bold"
              aria-label={t("projects_next")}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Swiper */}
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination, Mousewheel]}
          spaceBetween={15}
          slidesPerView={1} // default mobile
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 }, // sm
            768: { slidesPerView: 2, spaceBetween: 20 }, // md
            1024: { slidesPerView: 3, spaceBetween: 20 }, // lg
          }}
          mousewheel={{ forceToAxis: true }}
          loop={true}
          grabCursor={true}
          className="pb-10"
        >
          {filteredProjects?.map((project, index) => (
            <SwiperSlide key={`${activeCategory}-${project.title}-${index}`}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.05, 0.3),
                  ease: "easeOut",
                }}
              >
                <ProjectCard
                  project={project}
                  onHover={() => setHoveredProject(project)}
                  onLeave={() => setHoveredProject(null)}
                />
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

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
  );
};

export default Projects;
