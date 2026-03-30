// src/components/sections/Projects.jsx
import { PROJECTS } from "../../data/portfolioData";

// ── Single project card ───────────────────────────────────────────────────────
function ProjectCard({ num, xl, title, desc, tags, href }) {
  return (
    <div className={`pc${xl ? " xl" : ""}`}>
      <a href={href} className="pc-arr" target="_blank" rel="noopener noreferrer">↗</a>
      <div className="pc-num">{num}</div>
      <div className="pc-ttl">{title}</div>
      <p className="pc-desc">{desc}</p>
      <div className="stags">
        {tags.map((t) => (
          <span className="stag" key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}

// ── GitHub CTA card ───────────────────────────────────────────────────────────
function GitHubCard() {
  return (
    <div className="proj-gh">
      <div className="proj-gh-lbl">More on</div>
      <div className="proj-gh-big">GitHub</div>
      <a
        href="https://github.com/Rohit-Baranwal"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-p"
      >
        View All ↗
      </a>
    </div>
  );
}

// ── Projects section ──────────────────────────────────────────────────────────
export default function Projects() {
  return (
    <section className="sec-f" id="projects" aria-label="Featured Projects">
      <div className="sec-i">
        <div className="sec-lbl rv">03 — Projects</div>
        <h2 className="sec-ttl rv">Featured Work</h2>
      </div>

      {/* Top row: xl card + standard card */}
      <div className="proj-top rv3">
        <ProjectCard {...PROJECTS[0]} />
        <ProjectCard {...PROJECTS[1]} />
      </div>

      {/* Bottom row: standard card + GitHub CTA */}
      <div className="proj-bot rv3">
        <ProjectCard {...PROJECTS[2]} />
        <GitHubCard />
      </div>
    </section>
  );
}
