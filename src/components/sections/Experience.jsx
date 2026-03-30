// src/components/sections/Experience.jsx
import { EXP_TAGS } from "../../data/portfolioData";

export default function Experience() {
  return (
    <section className="sec" id="experience" aria-label="Work Experience">
      <div className="sec-lbl rv">02 — Experience</div>
      <h2 className="sec-ttl rv">Work History</h2>

      <div className="exp-wrap">
        <div className="exp-line" />

        <div className="exp-block rv">
          {/* Timeline dot with pulsing core */}
          <div className="exp-dot">
            <div className="exp-core" />
          </div>

          <div className="exp-period">07 / 2023 — Present</div>
          <div className="exp-role">Junior Associate Engineer</div>
          <div className="exp-co">Ariston Capital Services Pvt. Ltd · Mumbai, India</div>

          <ul className="exp-list">
            <li>
              Designed <strong>low-latency algorithmic trading applications</strong> using C# and
              REST APIs, reducing execution latency by <strong>60%</strong> and enabling
              high-frequency quantitative strategies.
            </li>
            <li>
              Built <strong>robust back-testing platforms</strong> with historical and real-time
              market data for realistic strategy validation under live conditions.
            </li>
            <li>
              Improved scalability via <strong>network throughput optimisation, concurrent
              programming</strong>, and SQL Server tuning through indexing, stored procedures,
              and caching.
            </li>
            <li>
              Developed <strong>real-time analytical dashboards</strong> using WinForms and
              .NET 4.0 to monitor P&amp;L, analytics, and order execution metrics live.
            </li>
            <li>
              Collaborated with traders and quants to{" "}
              <strong>translate mathematical models into production-grade algorithms</strong>{" "}
              with seamless platform integration.
            </li>
            <li>
              Built an interactive product configurator and applied{" "}
              <strong>SEO best practices</strong> — achieving{" "}
              <strong>40% higher online visibility</strong>.
            </li>
          </ul>

          <div className="exp-tags">
            {EXP_TAGS.map((t) => (
              <span className="exp-tag" key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
