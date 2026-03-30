// src/components/sections/About.jsx
import { CERTS } from "../../data/portfolioData";

export default function About() {
  return (
    <section className="sec" id="about" aria-label="About Rohit Baranwal">
      <div className="sec-lbl rv">00 — About</div>
      <h2 className="sec-ttl rv">Who I Am</h2>

      <div className="about-grid">
        {/* ── Left: bio ── */}
        <div>
          <p className="about-quote rv2">
            "Engineering precision meets creative problem-solving."
          </p>

          <p className="about-p rv">
            I'm a <strong>Software Engineer</strong> with 2.5+ years of experience building
            scalable backend systems, real-time applications, and algorithmic trading platforms.
          </p>

          <p className="about-p rv">
            At <strong>Ariston Capital Services</strong>, I design low-latency trading algorithms
            in C# — reducing latency by 60% and enabling quantitative strategies that demand
            microsecond execution.
          </p>

          <p className="about-p rv">
            My foundation in <strong>Electronics &amp; Telecommunication</strong> from the
            University of Mumbai gives me a systems-first mindset — thinking about memory,
            throughput, and concurrency at every layer.
          </p>

          <div className="about-hl rv">
            <div className="hl-n">60%</div>
            <div className="hl-t">
              <strong>Latency Reduction</strong>
              Trade execution speed via C# optimisation and concurrent programming
            </div>
          </div>

          <div className="about-hl rv">
            <div className="hl-n">40%</div>
            <div className="hl-t">
              <strong>Online Visibility</strong>
              Higher search visibility through SEO and interactive product configurator
            </div>
          </div>

          <div style={{ marginTop: "28px" }} className="rv">
            <a href="mailto:rohit_baranwal@outlook.com" className="btn-p">Get In Touch</a>
          </div>
        </div>

        {/* ── Right: certifications & education ── */}
        <div className="certs-card rv3">
          <div className="cert-h">Certifications &amp; Credentials</div>

          {CERTS.map((c) => (
            <div className="cert-row" key={c.name}>
              <span className="cert-n">{c.name}</span>
              <span className="cert-b">{c.org}</span>
            </div>
          ))}

          <div style={{ marginTop: "26px", paddingTop: "24px", borderTop: "1px solid var(--border)" }}>
            <div className="cert-h" style={{ marginBottom: "14px" }}>Education</div>
            <div style={{ fontSize: "15px", color: "var(--text)", marginBottom: "5px", fontWeight: 500 }}>
              B.E. — Electronics &amp; Telecommunication
            </div>
            <div style={{ fontSize: "13px", color: "var(--muted)", marginBottom: "6px" }}>
              University of Mumbai · 2019 – 2023
            </div>
            <div style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "var(--plasma)" }}>
              CGPA: 8.48 / 10
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
