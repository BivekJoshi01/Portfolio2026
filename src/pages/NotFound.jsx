import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, ArrowLeft, Compass } from "lucide-react";
import { useTranslation } from "react-i18next";

const NotFound = () => {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  const QUICK_LINKS = [
    { to: "/", label: t("notfound_quick_home") },
    { to: "/about-me", label: t("notfound_quick_about") },
    { to: "/projects", label: t("notfound_quick_projects") },
    { to: "/experience", label: t("notfound_quick_experience") },
    { to: "/contact-me", label: t("notfound_quick_contact") },
    { to: "/vs-profile", label: t("notfound_quick_vs") },
  ];

  return (
    <div className="w-full min-h-[80vh] flex items-center justify-center px-6">
      <div className="w-full max-w-2xl text-center">
        <div
          className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6"
          style={{
            background:
              "linear-gradient(135deg, var(--primary, #d9305f), var(--secondary, #ffb52e))",
            color: "#fff",
          }}
          aria-hidden
        >
          <Compass size={28} />
        </div>

        <div
          className="text-7xl sm:text-8xl font-extrabold leading-none"
          style={{
            background:
              "linear-gradient(90deg, var(--primary, #d9305f), var(--secondary, #ffb52e))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          404
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold mt-3">
          {t("notfound_title")}
        </h1>
        <p className="opacity-90 mt-2 wrap-break-word">
          {t("notfound_subtitle")} <code>{pathname}</code> —{" "}
          {t("notfound_subtitle_tail")}
        </p>

        <div className="flex flex-wrap gap-2 justify-center mt-6">
          {QUICK_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full border px-3 py-1.5 text-sm hover:scale-[1.02] active:scale-[0.98] transition-transform"
              style={{ borderColor: "rgba(125,125,125,0.35)" }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm hover:scale-[1.02] active:scale-[0.98] transition-transform"
            style={{ borderColor: "rgba(125,125,125,0.35)" }}
          >
            <ArrowLeft size={16} />
            {t("notfound_go_back")}
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform"
            style={{ background: "var(--primary, #d9305f)" }}
          >
            <Home size={16} />
            {t("notfound_home")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
