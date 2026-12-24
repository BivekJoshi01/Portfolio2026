import React from "react";
import logoSvg from "../../assets/BivekJoshi.svg?raw";

// Inlined (not an <img>) so the logo's fills can follow the active theme's CSS variables.
const BrandLogo = ({ className = "", ...props }) => (
  <span
    className={`block [&>svg]:block [&>svg]:h-full [&>svg]:w-auto ${className}`}
    dangerouslySetInnerHTML={{ __html: logoSvg }}
    {...props}
  />
);

export default BrandLogo;
