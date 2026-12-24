import React from "react";
import TechnologyUsed from "../TechnologyUsed/TechnologyUsed";
import EducationTemple from "./EducationTemple";
import Strength from "./Strength";
import { useTranslation } from "react-i18next";
import useEducationData from "./EducationData";

const EducationPageLayout = () => {
  const { t } = useTranslation();

  const { EducationList } = useEducationData();

  const featured = EducationList?.find((e) => e.featured);
  const rest = EducationList?.filter((e) => !e.featured);

  return (
    <section className="legible w-full py-10 lg:[@media(max-height:800px)]:py-2 px-4 sm:px-6 lg:px-0">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        {/* LEFT SIDE */}
        <div className="min-w-0 lg:col-span-8">
          {/* Header */}
          <h2
            className="
          text-3xl sm:text-4xl md:text-5xl
          font-extrabold leading-tight
          mb-3 md:mb-4
        "
          >
            {t("education")}{" "}
            <span className="bg-(--secondary) bg-clip-text text-transparent">
              {t("educationPre")}
            </span>
          </h2>

          <p className="text-base sm:text-lg lg:text-xl max-w-2xl lg:[@media(max-height:800px)]:max-w-none lg:[@media(max-height:800px)]:text-base leading-relaxed">
            {t("educationJourney")}
          </p>

          <EducationTemple featured={featured} rest={rest} />
        </div>

        {/* RIGHT SIDE — moves below on mobile */}
        <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-10">
          {/* Desktop and tablet: show */}
          <div className="w-full h-[320px] lg:[@media(max-height:800px)]:h-[210px] rounded-2xl overflow-hidden hidden sm:block">
            <TechnologyUsed />
          </div>

          <Strength />
        </div>
      </div>
    </section>
  );
};

export default EducationPageLayout;
