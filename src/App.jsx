import React, { useEffect } from "react";
import "./App.css";
import AppRoutes from "./routes/AppRoutes";
import i18n from "./i18n";
import { useSelector } from "react-redux";
import GridAnimation from "./pages/GridAnimation";
import { applyTheme } from "./applyTheme";
import { theme } from "./theme";
import ScrollProgress from "./components/ScrollUtils/ScrollProgress";

const App = () => {
  const lang = useSelector((state) => state.lang.lang);

  useEffect(() => {
    applyTheme(theme);
  }, []);

  useEffect(() => {
    if (lang) {
      i18n.changeLanguage(lang);
    }
  }, [lang]);

  useEffect(() => {
    // Disable right click
    const handleContextMenu = (e) => {
      e.preventDefault();
    };

    // Disable inspect shortcuts
    const handleKeyDown = (e) => {
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && e.key === "I") ||
        (e.ctrlKey && e.shiftKey && e.key === "C") ||
        (e.ctrlKey && e.key === "U")
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="app-root text-white">
      {/* Floating spheres */}
      <div className="bg">
        <div className="sphere"></div>
        <div className="sphere"></div>
        <div className="sphere"></div>
        <div className="sphere"></div>
      </div>

      {/* Grid overlay */}
      <GridAnimation />

      {/* Reading progress + back-to-top */}
      <ScrollProgress />

      {/* App content */}
      <div className="content">
        <AppRoutes />
      </div>
    </div>
  );
};

export default App;
