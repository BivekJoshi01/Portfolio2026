import React from "react";
import { useTranslation } from "react-i18next";
import ContactCard from "./ContactCard";
import ContactLinks from "./ContactLinks";
import ContactPlace from "./ContactPlace";
import JhyaFrame from "./JhyaFrame";
import "./ContactMe.css";

const ContactMe = () => {
  const { t } = useTranslation();

  return (
    <div className="contact-page">
      <div className="contact-intro">
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-3">
          {t("contact_title")}{" "}
          <span className="text-(--secondary)">{t("contact_title_accent")}</span>
        </h2>
        <p className="text-base sm:text-lg max-w-lg leading-relaxed opacity-85 mb-6">
          {t("contact_subtitle")}
        </p>
        <ContactLinks />
      </div>

      <div className="contact-window">
        <JhyaFrame toran className="h-full">
          <ContactCard />
        </JhyaFrame>
      </div>

      <JhyaFrame className="contact-map">
        <ContactPlace />
      </JhyaFrame>
    </div>
  );
};

export default ContactMe;
