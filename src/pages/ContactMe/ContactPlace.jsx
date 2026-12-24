import React, { Suspense, lazy, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ExternalLink, Globe2, MapPin } from "lucide-react";
import GlobeLoader from "./GlobeLoader";

// three.js + textures live in their own chunk so the form renders immediately.
const EarthScene = lazy(() => import("./EarthScene"));

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7066.988841507452!2d85.32366919999996!3d27.6711098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19daaaad1fb9%3A0xce05a6a8240aca9d!2sTangal%20Tole%2C%20Lalitpur%2044600!5e0!3m2!1sen!2snp!4v1709290723897!5m2!1sen!2snp";
const MAP_LINK_URL = "https://maps.google.com/?q=Tangal+Tole,+Lalitpur+44600";

const clock = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kathmandu",
});

const useNepalTime = () => {
  const [time, setTime] = useState(() => clock.format(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format(new Date())), 5000);
    return () => clearInterval(timer);
  }, []);
  return time;
};

// Where I am: a globe turned to Nepal that zooms into a street map
const ContactPlace = () => {
  const { t } = useTranslation();
  const time = useNepalTime();
  const [view, setView] = useState("globe"); // globe | zooming | map

  return (
    <div className="contact-place">
      <div className="contact-place-view">
        {view === "map" ? (
          <iframe
            title={t("contact_map_title")}
            src={MAP_EMBED_URL}
            className="absolute inset-0 w-full h-full border-0"
            style={{ filter: "invert(90%) hue-rotate(180deg)" }}
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <Suspense fallback={<GlobeLoader />}>
            <EarthScene
              zooming={view === "zooming"}
              onZoom={() => setView("zooming")}
              onArrive={() => setView("map")}
            />
          </Suspense>
        )}
      </div>

      <div className="contact-place-bar">
        <div>
          <p className="font-semibold">{t("contact_place")}</p>
          <p className="text-sm opacity-75">{t("contact_local_time", { time })}</p>
        </div>
        <div className="flex gap-2">
          {view === "map" ? (
            <>
              <button type="button" className="contact-small-button" onClick={() => setView("globe")}>
                <Globe2 size={15} aria-hidden />
                {t("contact_show_globe")}
              </button>
              <a className="contact-small-button" href={MAP_LINK_URL} target="_blank" rel="noreferrer">
                <ExternalLink size={15} aria-hidden />
                {t("contact_open_map")}
              </a>
            </>
          ) : (
            <button type="button" className="contact-small-button" onClick={() => setView("map")}>
              <MapPin size={15} aria-hidden />
              {t("contact_show_map")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPlace;
