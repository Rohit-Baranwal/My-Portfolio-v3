// src/components/PageDots.jsx
import { NAV_SECTIONS } from "../data/portfolioData";

const ALL_SECTIONS = ["hero", ...NAV_SECTIONS];

const TITLES = {
  hero:       "Top",
  about:      "About",
  skills:     "Skills",
  experience: "Experience",
  projects:   "Projects",
  contact:    "Contact",
};

export default function PageDots({ activeSection }) {
  const scrollTo = (id) => {
    if (id === "hero") window.scrollTo({ top: 0, behavior: "smooth" });
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="page-dots">
      {ALL_SECTIONS.map((id) => (
        <button
          key={id}
          className={`pd${activeSection === id ? " on" : ""}`}
          title={TITLES[id]}
          onClick={() => scrollTo(id)}
        />
      ))}
    </div>
  );
}
