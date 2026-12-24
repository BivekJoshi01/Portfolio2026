import React from "react";
import ContactCard from "./ContactMe/ContactCard";
import JhyaFrame from "./ContactMe/JhyaFrame";
import JatraPhotos from "./JatraPhotos";

// Last screen of the home page: the contact form, standing in front of the right
// edge of Bhoto Jatra. The bhoto itself is part of the scene behind.
const JatraFinale = () => (
  <div className="day-theme w-full px-7 lg:px-4 flex justify-center lg:justify-end">
    <JhyaFrame className="w-full max-w-[520px] lg:mr-4">
      <ContactCard compact />
      <JatraPhotos />
    </JhyaFrame>
  </div>
);

export default JatraFinale;
