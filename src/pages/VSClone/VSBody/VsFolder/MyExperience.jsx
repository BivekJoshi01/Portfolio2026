import React from "react";
import VSBodyHelper from "../VSBodyHelper";

const SOURCE = `{
  "name": "Bivek Joshi",
  "headline": "Full-Stack Developer · React + Node",
  "location": "Lalitpur, Nepal",
  "open_to": ["Remote", "Hybrid", "Contract", "Full-time"],
  "experience": [
    {
      "company": "Legal Remit",
      "role": "Mid Level Frontend Developer",
      "type": "Full-time",
      "start": "2024-07",
      "end": "present",
      "stack": ["React", "Redux Toolkit", "Tailwind", "REST"],
      "highlights": [
        "Built a real-time chat with WebSockets (Socket.IO / STOMP)",
        "Uses Redux for complex state management",
        "Works with backend teams to optimize API responses"
      ]
    },
    {
      "company": "DG HUB",
      "role": "Frontend Intern > Associate Jr",
      "type": "Full-time",
      "start": "2022-12",
      "end": "2024-05",
      "stack": ["React", "TypeScript", "Redux", "REST"],
      "highlights": [
        "Worked on the Clients Portal, HRMS and KYC System",
        "Built frontends with React, TypeScript, Formik, Yup and Redux",
        "Improved the UI with styled-components and component libraries"
      ]
    },
    {
      "company": "Tribhuvan University",
      "role": "Campus Summer Project",
      "type": "Project",
      "start": "2021-03",
      "end": "2024-04",
      "stack": ["React", "Tailwind"],
      "highlights": [
        "Render Education Consultancy: landing page with login portal",
        "Pet Care and Adoption E-commerce"
      ]
    }
  ],
  "languages": ["Nepali", "English", "Nepal Bhasa"],
  "interests": ["Open source", "3D on the web", "Coffee"]
}
`;

const MyExperience = () => (
  <VSBodyHelper language="json" initialValue={SOURCE} />
);

export default MyExperience;
