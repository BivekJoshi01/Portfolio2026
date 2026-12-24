import React from "react";

const SocialLink = ({ item, style }) => (
  <a
    href={item.link}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={item.name}
    title={item.name}
    className="social"
    style={style}
  >
    {item.icon}
  </a>
);

export default SocialLink;
