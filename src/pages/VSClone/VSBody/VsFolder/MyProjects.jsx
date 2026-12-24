import React from "react";
import VSBodyHelper from "../VSBodyHelper";

const SOURCE = `import React, { useMemo, useState } from "react";

// Selected work — public client projects + internal tools.
export const PROJECTS = [
  {
    title: "Legal Remit",
    category: "Fintech",
    stack: ["React", "Node", "Postgres"],
    summary: "Cross-border remittance platform — KYC, payouts, ledgers.",
    url: "https://legalremit.com",
  },
  {
    title: "Fly Lumbini",
    category: "Web",
    stack: [],
    summary: "Flight ticketing website from the Legal Remit group.",
    url: "https://flylumbini.com",
  },
  {
    title: "BreastScan",
    category: "Web",
    stack: ["Next.js", "TypeScript", "Express", "MySQL"],
    summary: "English and Nepali screening site: centre finder, booking requests, admin.",
    url: "https://breastscan.health",
  },
  {
    title: "Invest Care",
    category: "Web",
    stack: ["Next.js", "Three.js", "Express", "MySQL"],
    summary: "Corporate website with a 3D hero scene and a custom-built CMS portal.",
    url: "https://investcare.com.np",
  },
  {
    title: "Probity Advisory",
    category: "Web",
    stack: ["React", "TypeScript", "Three.js", "Tailwind"],
    summary: "Website for an outsourced accounting firm, with a live 3D Earth.",
    url: "https://probityadvisory.co.uk",
  },
  {
    title: "Ardent Technicals",
    category: "Enterprise",
    stack: ["React", "TypeScript", "Express", "PostgreSQL"],
    summary: "Multi-company platform: inventory, sales, accounts and online stores.",
    url: "https://ardenttechnicals.com.np",
  },
  {
    title: "DGHub HRMS",
    category: "Enterprise",
    stack: ["React", "Redux Toolkit"],
    summary: "Internal HR system: payroll, attendance, leave workflows.",
    url: "https://dghub.io",
  },
  {
    title: "Café Bizarre",
    category: "Web",
    stack: ["React", "MUI"],
    summary: "Cafe website and restaurant system: orders, tables, inventory.",
    url: "https://cafebizarre.com.np",
  },
  {
    title: "Yejus Paw",
    category: "E-commerce",
    stack: ["React", "Node", "PostgreSQL"],
    summary: "Pet-care e-commerce: food, grooming, training, adoption.",
    url: "https://yejus-paw.onrender.com",
  },
];

const CATEGORIES = ["All", "Fintech", "Enterprise", "Web", "E-commerce"];

const Projects = () => {
  const [active, setActive] = useState("All");

  const visible = useMemo(() => {
    if (active === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === active);
  }, [active]);

  return (
    <section className="projects">
      <header>
        <h1>My Projects</h1>
        <p>Each project is a unique piece of development.</p>
      </header>

      <nav className="filters" role="tablist">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={active === c ? "active" : ""}
          >
            {c}
          </button>
        ))}
      </nav>

      <ul className="grid">
        {visible.map((p) => (
          <li key={p.title} className="card">
            <h3>{p.title}</h3>
            <small>{p.category}</small>
            <p>{p.summary}</p>
            <ul className="stack">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <a href={p.url} target="_blank" rel="noreferrer">
              Visit →
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Projects;
`;

const MyProjects = () => (
  <VSBodyHelper language="jsx" initialValue={SOURCE} />
);

export default MyProjects;
