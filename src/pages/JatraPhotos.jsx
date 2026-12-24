import React from "react";
import Chariot from "../components/Jatra/Chariot";
import DhimeBand from "../components/Jatra/DhimeBand";
import Narasimha from "../components/Jatra/Narasimha";
import "./JatraPhotos.css";

/* Keepsakes of the jatras seen on the way down the page, put up on the carved
   frame of the contact form once the rice is being planted. Shown by data-ropai
   on <html>, see Jatra.jsx */
const PHOTOS = [
  { name: "narasimha", label: "Narasimha at Kartik Naach", scene: <Narasimha /> },
  { name: "chariot", label: "The Rato Machhindranath chariot", scene: <Chariot /> },
  { name: "band", label: "The dhime band", scene: <DhimeBand /> },
];

const JatraPhotos = () => (
  <div className="jatra-photos">
    {PHOTOS.map(({ name, label, scene }) => (
      <div key={name} className={`jatra-photo jatra-photo-${name}`} role="img" aria-label={label}>
        <div className="jatra-photo-print">
          <div className="jatra-photo-picture">
            {scene}
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default JatraPhotos;
