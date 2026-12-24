/**
 * Single source of truth for all theme colors. The site has one theme:
 * rhododendron crimson and marigold on a near-black sky.
 */
export const theme = {
  "--bg": "#0a0710",
  // Sunset of the Machhindranath jatra; --night-sky fades in for Kartik Naach
  "--sky":
    "linear-gradient(#070509 0%, #0b0810 42%, #190d17 62%, #3a1820 80%, #6e2f22 100%)",
  "--night-sky":
    "linear-gradient(#030408 0%, #060a16 40%, #0e1930 64%, #1c3055 84%, #2c4672 100%)",
  "--text": "#f4f0ff",
  "--primary": "#d9305f",
  "--accent": "#ffc764",
  "--primary-hover": "#ef4b78",
  "--secondary": "#ffb52e",
  "--on-secondary": "#1a1545",
  "--highlight": "#ffb52e",
  "--on-highlight": "#1a1545",
  "--card": "#1b1424",
  // Behind text: nearly solid, so the scene never shows through the letters
  "--panel": "rgba(27, 20, 36, 0.9)",
  "--surface": "rgba(20, 14, 27, 0.97)",
  "--nav-pill-bg": "rgba(20, 14, 27, 0.85)",
  "--nav-pill-border": "rgba(255, 226, 214, 0.2)",
  "--nav-text": "#f4f0ff",
  "--nav-text-muted": "#e0d8ea",
  "--sidebar-bg": "#130d1a",
  "--sidebar-border": "rgba(255, 226, 214, 0.16)",
  "--glow-color": "rgba(217, 48, 95, 0.25)",
  "--primary-subtle": "rgba(255, 226, 214, 0.1)",
  "--card-border": "rgba(255, 226, 214, 0.18)",
  // Fittings and lettering on lacquered wood: player, projects, about me
  "--brass": "#e0a83a",
  "--brass-light": "#ffdf94",
  "--brass-dark": "#8a5a16",
  "--cream": "#f8ecd6",
};
