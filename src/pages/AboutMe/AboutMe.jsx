import React from "react";
import MyAboutInfo from "./MyAboutInfo";
import ProfileCard from "./ProfileCard";
import SocialLink from "./SocialLink";
import { socials } from "./MeInfo";
import "./AboutMe.css";

// Where each link sits on the hand-drawn line, in % of its width and height
const STOPS = [
  [4.4, 35.7],
  [94.8, 25.5],
  [4.4, 71.4],
  [96.1, 71.4],
  [56.8, 99.5],
];

const Orbit = () => (
  <div className="orbit max-lg:hidden">
    <div className="orbit-line" aria-hidden />
    {socials.map((item, i) => (
      <div
        key={item.name}
        className="orbit-stop"
        style={{ left: `${STOPS[i][0]}%`, top: `${STOPS[i][1]}%` }}
      >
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
