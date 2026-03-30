// src/components/sections/Skills.jsx
import { useSkillBars } from "../../hooks/usePortfolioHooks";
import { SKILLS } from "../../data/portfolioData";

export default function Skills() {
  useSkillBars(); // triggers .br-f.on when skill cards enter viewport

  return (
    <section className="sec-f" id="skills" aria-label="Technical Skills">
      <div className="sec-i">
        <div className="sec-lbl rv">01 — Skills</div>
        <h2 className="sec-ttl rv">Technical Arsenal</h2>
      </div>

      <div className="skills-grid rv3">
        {SKILLS.map((sk) => (
          <div className="sk-card" key={sk.title}>
            <span className="sk-icon">{sk.icon}</span>
            <div className="sk-ttl">{sk.title}</div>

            {/* Technology chips */}
            <div className="chips">
              {sk.chips.map((c) => (
                <span className="chip" key={c}>{c}</span>
              ))}
            </div>

            {/* Animated skill bars */}
            {sk.bars.map((b) => (
              <div className="br" key={b.label}>
                <div className="br-lbl">
                  <span>{b.label}</span>
                  <span>{b.pct}%</span>
                </div>
                <div className="br-t">
                  <div className="br-f" style={{ "--w": b.pct + "%" }} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
