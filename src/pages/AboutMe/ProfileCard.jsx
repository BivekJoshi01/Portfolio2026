import React from "react";
import RealMe from "../../assets/Me/RealMe.png";
import { useTranslation } from "react-i18next";
import SocialLink from "./SocialLink";
import { socials } from "./MeInfo";

const ProfileCard = () => {
  const { t } = useTranslation();
  return (
    <div className="about-panel about-card relative w-full max-w-[360px]">
      <span className="dhaka" aria-hidden />

      <div className="px-6 pt-5 pb-7 text-center">
        <div className="flex items-center gap-2 text-sm mb-5">
          <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
          {t("profile")}
        </div>

        <img className="about-photo" src={RealMe} alt={t("myFullName")} />

        <h3 className="mt-6 text-xl font-bold leading-snug">{t("myFullName")}</h3>
        <p className="text-base text-(--accent)">Frontend Developer</p>

        <div className="mt-5 flex justify-center gap-2 flex-wrap">
          {["React", "UI / UX", "Performance"].map((skill) => (
            <span key={skill} className="about-chip">{skill}</span>
          ))}
        </div>

        {/* Phones and tablets: no room for the path around the card */}
        <div className="lg:hidden mt-6 flex justify-center gap-2.5">
          {socials.map((item) => (
            <SocialLink key={item.name} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
