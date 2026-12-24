import React from "react";
import MyProfile from "./MyProfile/MyProfile";
import AboutMe from "./AboutMe/AboutMe";
import Projects from "./Projects/Projects";
import EducationPageLayout from "./Education/EducationPageLayout";
import StatsSection from "../components/Stats/StatsSection";
import MusicPlayer from "../components/MusicPlayer/MusicPlayer";

// Top padding keeps the fixed logo off the headings on small screens
const SECTION =
  "min-h-[99vh] snap-start flex items-center justify-center pt-20 lg:pt-0";

const Home = () => {
  return (
    <div className="h-[99vh] w-full overflow-y-scroll scrollbar-hide snap-y snap-proximity lg:snap-mandatory">
      <section className={SECTION}>
        <MyProfile />
      </section>

      <section className={SECTION}>
        <AboutMe />
      </section>

      <section className={SECTION}>
        <StatsSection />
      </section>

      <section className={SECTION}>
        <EducationPageLayout />
      </section>

      <section className={SECTION}>
        <Projects />
      </section>

      <section className={SECTION}>
        <MusicPlayer />
      </section>
    </div>
  );
};

export default Home;
