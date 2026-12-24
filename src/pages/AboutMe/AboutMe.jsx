import React from "react";
import MyAboutInfo from "./MyAboutInfo";
import ProfileCard from "./ProfileCard";
import SocialLink from "./SocialLink";
import { socials } from "./MeInfo";
import "./AboutMe.css";

// Where each link sits on the path, in degrees clockwise from the right
const STOPS = [205, -14, 164, 22, 104];
const onPath = (degrees) => {
  const angle = (degrees * Math.PI) / 180;
  return {
    left: `${(50 + 50 * Math.cos(angle)).toFixed(1)}%`,
    top: `${(50 + 50 * Math.sin(angle)).toFixed(1)}%`,
  };
};

const Orbit = () => (
  <div className="orbit max-lg:hidden">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      <ellipse cx="50" cy="50" rx="50" ry="50" />
    </svg>
    {socials.map((item, i) => (
      <div key={item.name} className="orbit-stop" style={onPath(STOPS[i])}>
        <SocialLink item={item} style={{ animationDelay: `${i * -1.2}s` }} />
      </div>
    ))}
  </div>
);

const AboutMe = () => {
  return (
    <section className="relative py-4 lg:py-16 lg:[@media(max-height:800px)]:py-4">
      <div
        className="
          relative max-w-7xl mx-auto
          grid lg:grid-cols-2
          gap-12 lg:gap-24
          items-center
          px-5 sm:px-6
        "
      >
        {/* LEFT — PROFILE CARD */}
        <div className="relative flex justify-center">
          <Orbit />
          <ProfileCard />
        </div>

        {/* RIGHT — CONTENT */}
        <MyAboutInfo />
      </div>
    </section>
  );
};

export default AboutMe;
