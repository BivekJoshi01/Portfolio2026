import React from "react";
import MyProfile from "./MyProfile/MyProfile";
import AboutMe from "./AboutMe/AboutMe";
import Projects from "./Projects/Projects";
import EducationPageLayout from "./Education/EducationPageLayout";
import StatsSection from "../components/Stats/StatsSection";
import MusicPlayer from "../components/MusicPlayer/MusicPlayer";
import JatraFinale from "./JatraFinale";
import { useHeroIntro } from "./MyProfile/useHeroIntro";

// Top padding keeps the fixed navbar off the headings on small screens and in
// short windows
const SECTION =
  "min-h-[99vh] snap-start flex items-center justify-center pt-20 lg:pt-0 lg:[@media(max-height:800px)]:pt-20";

const Home = () => {
  useHeroIntro();

  return (
    <div
      data-page-scroll
      className="hero-stage h-[99vh] w-full overflow-y-scroll scrollbar-hide snap-y snap-proximity lg:snap-mandatory"
    >
      {/* Phones: keep the text above the crowd */}
      <section className={`${SECTION} pb-[14vh] lg:pb-0`}>
        <MyProfile />
      </section>

      <section className={SECTION}>
        <AboutMe />
      </section>

      {/* Narasimha rises behind this section, see Jatra.jsx */}
      <section className={`${SECTION} pb-[12vh] lg:pb-[17vh]`} data-jatra-stage>
        <StatsSection />
      </section>

      <section className={SECTION}>
        <EducationPageLayout />
      </section>

      {/* Stays on screen until every project has scrolled past */}
      <section className="snap-start">
        <Projects />
      </section>

      {/* Phones and short windows: room for the dhime band below the player */}
      <section
        className={`${SECTION} pb-[14vh] lg:pb-0 lg:[@media(max-height:860px)]:pb-[20vh]`}
        data-band-stage
      >
        <MusicPlayer />
      </section>

      {/* Phones: form on top, the bhoto is held up below it */}
      <section
        className="min-h-[99vh] snap-start flex items-start lg:items-center justify-center pt-24 pb-[30vh] lg:pt-0 lg:pb-[6vh] lg:[@media(max-height:800px)]:pt-20"
        data-bhoto-stage
      >
        <JatraFinale />
      </section>
    </div>
  );
};

export default Home;
