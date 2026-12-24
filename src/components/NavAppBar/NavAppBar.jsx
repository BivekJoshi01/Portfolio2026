import React, { useState, useCallback, useMemo } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { Menu } from "lucide-react";
import { useTranslation } from "react-i18next";
import BrandLogo from "../BrandLogo/BrandLogo";
import CButton from "../Custom/CButton";
import "./NavAppBar.css";
import ModeLanguage from "../../pages/ModeLanguage";
import MobileMenuOption from "./MobileMenuOption";

const NavAppBar = ({ onLogoClick }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  const NAV_ITEMS = useMemo(
    () => [
      { name: t("nav_aboutMe"), path: "/about-me" },
      { name: t("nav_projects"), path: "/projects" },
      { name: t("nav_experience"), path: "/experience" },
      { name: t("nav_contact"), path: "/contact-me" },
    ],
    [t]
  );

  const goTo = useCallback(
    (path) => {
      navigate(path);
      setIsOpen(false);
    },
    [navigate],
  );

  const closeSidebar = useCallback(() => setIsOpen(false), []);

  return (
    <nav
      className="relative z-40 flex w-full items-center justify-between"
      role="navigation"
      aria-label="Main"
    >
      {/* Decorative glow — desktop only */}
      <div
        className="hero-nav-item nav-glow pointer-events-none absolute -left-20 -top-20 hidden h-64 w-64 rounded-full blur-[100px] md:block"
        aria-hidden
      />

      {/* Logo */}
      <button
        type="button"
        onClick={() => {
          goTo("/");
          onLogoClick?.();
        }}
        className="hero-logo flex h-20 items-center cursor-pointer select-none transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-(--primary) focus-visible:ring-offset-2"
        aria-label="Go to home"
      >
        <BrandLogo className="h-12 sm:h-14" aria-hidden />
      </button>

      {/* Desktop: pill nav */}
      <ul
        className="hero-nav-item nav-pill hidden items-center gap-0.5 rounded-full border backdrop-blur-xl lg:flex"
        style={{ padding: "6px 6px" }}
      >
        {NAV_ITEMS.map(({ name, path }) => (
          <li key={path}>
            <NavLink to={path} onClick={closeSidebar}>
              {({ isActive }) => (
                <span
                  className={clsx(
                    "nav-pill-link block rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-(--primary) focus-visible:ring-offset-2",
                    isActive && "nav-pill-link--active",
                  )}
                >
                  {name}
                </span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Desktop: CTA */}
      <div className="hero-nav-item hidden lg:flex gap-3.5 items-center">
        <button
          type="button"
          onClick={() => {
            const isMac = /mac/i.test(navigator.userAgent);
            const ev = new KeyboardEvent("keydown", {
              key: "k",
              ctrlKey: !isMac,
              metaKey: isMac,
              bubbles: true,
            });
            window.dispatchEvent(ev);
          }}
          className="flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors hover:border-(--accent)!"
          style={{ borderColor: "var(--nav-pill-border)", background: "var(--nav-pill-bg)" }}
          aria-label="Open command palette"
          title="Quick search (Ctrl+K)"
        >
          <span>{t("nav_search")}</span>
          <kbd className="px-1 py-0.5 rounded border text-xs" style={{ borderColor: "rgba(125,125,125,0.35)" }}>
            ⌘K
          </kbd>
        </button>
        <ModeLanguage />
        <CButton variant="primary" onClick={() => goTo("/contact-me")}>
          {t("nav_hireMe")}
        </CButton>
      </div>

      {/* Mobile: menu button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="hero-nav-item nav-pill mr-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border backdrop-blur-xl lg:hidden"
        style={{ color: "var(--nav-text)" }}
        aria-label={t("nav_menu")}
        aria-expanded={isOpen}
      >
        <Menu size={20} />
      </button>

      {/* Mobile: overlay + sidebar */}
      <AnimatePresence>
        {isOpen && (
          <MobileMenuOption
            NAV_ITEMS={NAV_ITEMS}
            closeSidebar={closeSidebar}
            goTo={goTo}
          />
        )}
      </AnimatePresence>
    </nav>
  );
};

export default NavAppBar;
