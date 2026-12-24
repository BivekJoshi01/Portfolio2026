import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X, ChevronRight } from "lucide-react";
import clsx from "clsx";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import CButton from "../Custom/CButton";
import ModeLanguage from "../../pages/ModeLanguage";

const SIDEBAR_VARIANTS = {
  open: {
    x: 0,
    transition: { type: "spring", damping: 26, stiffness: 280 },
  },
  closed: {
    x: "100%",
    transition: { type: "spring", damping: 26, stiffness: 280 },
  },
};

const SIDEBAR_STAGGER = {
  open: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
  closed: {
    transition: { staggerChildren: 0.03, staggerDirection: -1 },
  },
};

const SIDEBAR_ITEM = {
  open: { opacity: 1, y: 0 },
  closed: { opacity: 0, y: 12 },
};

const MobileMenuOption = ({ NAV_ITEMS, closeSidebar, goTo }) => {
  const { t } = useTranslation();

  useEffect(() => {
    const onKeyDown = (e) => e.key === "Escape" && closeSidebar();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeSidebar]);

  // Portalled to <body>: the navbar is transformed, which would otherwise trap
  // these fixed elements inside the navbar's own box.
  return createPortal(
    <div
      className="day-theme fixed inset-0 z-100 lg:hidden"
      style={{ color: "var(--nav-text)" }}
    >
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeSidebar}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />

      {/* Sidebar */}
      <motion.aside
        variants={SIDEBAR_VARIANTS}
        initial="closed"
        animate="open"
        exit="closed"
        role="dialog"
        aria-modal="true"
        aria-label={t("nav_menu")}
        className="nav-sidebar absolute right-0 top-0 flex h-full w-[88%] max-w-82.5 flex-col overflow-y-auto border-l shadow-2xl"
      >
        <header className="flex items-center justify-between px-5 py-4">
          <ModeLanguage />
          <button
            type="button"
            autoFocus
            onClick={closeSidebar}
            aria-label="Close menu"
            className="nav-sidebar-close flex h-11 w-11 items-center justify-center rounded-full transition"
          >
            <X size={22} />
          </button>
        </header>

        <motion.ul
          variants={SIDEBAR_STAGGER}
          className="flex flex-1 flex-col gap-2 px-5 py-3"
        >
          {NAV_ITEMS?.map(({ name, path }) => (
            <motion.li key={path} variants={SIDEBAR_ITEM}>
              <NavLink
                to={path}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  clsx(
                    "nav-sidebar-link flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                    isActive && "nav-sidebar-link--active",
                  )
                }
              >
                <span className="tracking-wide">{name}</span>
                <ChevronRight size={20} className="opacity-60" />
              </NavLink>
            </motion.li>
          ))}
        </motion.ul>

        {/* Bottom CTA */}
        <div className="p-5">
          <CButton
            variant="primary"
            fullWidth
            className="py-3.5"
            onClick={() => goTo("/contact-me")}
          >
            {t("nav_hireMe")}
          </CButton>
        </div>
      </motion.aside>
    </div>,
    document.body,
  );
};

export default MobileMenuOption;
