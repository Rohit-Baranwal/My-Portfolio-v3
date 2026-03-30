// src/components/sections/Hero.jsx
import { useEffect, useRef, useState } from "react";
import { METRICS, TYPEWRITER_PHRASES } from "../../data/portfolioData";
import { useCounter } from "../../hooks/usePortfolioHooks";

// ── Typewriter ────────────────────────────────────────────────────────────────
function Typewriter() {
  const [text, setText] = useState("");

  useEffect(() => {
    let pi = 0, ci = 0, del = false, timer;

    function tick() {
      const cur = TYPEWRITER_PHRASES[pi];
      if (!del) {
        if (ci < cur.length) {
          setText(cur.slice(0, ++ci));
          timer = setTimeout(tick, 72);
        } else {
          timer = setTimeout(() => { del = true; tick(); }, 2400);
        }
      } else {
        if (ci > 0) {
          setText(cur.slice(0, --ci));
          timer = setTimeout(tick, 38);
        } else {
          del = false;
          pi  = (pi + 1) % TYPEWRITER_PHRASES.length;
          timer = setTimeout(tick, 280);
        }
      }
    }

    tick();
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="hero-role">
      <span id="typeTarget">{text}</span>
      <span className="tcur" />
    </div>
  );
}

// ── Animated metric counter ───────────────────────────────────────────────────
function MetricCounter({ val, suf, dec, lbl }) {
  const { display, ref } = useCounter(val, dec);
  return (
    <div className="metric">
      <div className="m-num" ref={ref}>{display}{suf}</div>
      <div className="m-lbl">{lbl}</div>
    </div>
  );
}

// ── Hero Orb SVG ──────────────────────────────────────────────────────────────
function HeroOrb() {
  return (
    <div className="hero-orb" aria-hidden="true">
      <svg viewBox="0 0 480 480" className="orb-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="rg1" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="rgba(100,244,255,0.18)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <radialGradient id="rg2" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="rgba(168,85,247,0.14)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <circle cx="240" cy="240" r="222" stroke="rgba(100,244,255,0.12)" strokeWidth="1" />
        <circle cx="240" cy="240" r="180" stroke="rgba(168,85,247,0.09)" strokeWidth="1" />
        <circle cx="240" cy="240" r="138" stroke="rgba(244,114,182,0.07)" strokeWidth="1" />
        <circle cx="240" cy="240" r="96"  stroke="rgba(251,191,36,0.06)"  strokeWidth="1" />
        <circle cx="240" cy="240" r="222" fill="url(#rg1)" />
        <circle cx="240" cy="240" r="116" fill="url(#rg2)" />
        <text x="176" y="253" fontFamily="JetBrains Mono,monospace" fontSize="14" fill="rgba(100,244,255,0.5)">&lt;/&gt;</text>
        <text x="283" y="181" fontFamily="JetBrains Mono,monospace" fontSize="12" fill="rgba(168,85,247,0.45)">{"{ }"}</text>
        <text x="126" y="324" fontFamily="JetBrains Mono,monospace" fontSize="11" fill="rgba(244,114,182,0.4)">=&gt;</text>
        <text x="300" y="313" fontFamily="JetBrains Mono,monospace" fontSize="12" fill="rgba(100,244,255,0.4)">C#</text>
        <text x="198" y="158" fontFamily="JetBrains Mono,monospace" fontSize="10" fill="rgba(251,191,36,0.35)">SQL</text>
        {/* Orbiting dots */}
        <circle cx="240" cy="18"  r="5.5" fill="rgba(100,244,255,0.8)">
          <animateTransform attributeName="transform" type="rotate" from="0 240 240"   to="360 240 240"  dur="9s"  repeatCount="indefinite" />
        </circle>
        <circle cx="462" cy="240" r="4"   fill="rgba(168,85,247,0.8)">
          <animateTransform attributeName="transform" type="rotate" from="0 240 240"   to="-360 240 240" dur="15s" repeatCount="indefinite" />
        </circle>
        <circle cx="240" cy="62"  r="3.5" fill="rgba(244,114,182,0.8)">
          <animateTransform attributeName="transform" type="rotate" from="120 240 240" to="480 240 240"  dur="7s"  repeatCount="indefinite" />
        </circle>
        <circle cx="58"  cy="240" r="3"   fill="rgba(251,191,36,0.7)">
          <animateTransform attributeName="transform" type="rotate" from="60 240 240"  to="-300 240 240" dur="12s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

// ── Hero section ──────────────────────────────────────────────────────────────
export default function Hero() {
  const els = useRef([]);

  // Staggered entrance animation (iOS Safari safe — JS-driven)
  useEffect(() => {
    els.current.forEach((el, i) => {
      if (!el) return;
      setTimeout(() => el.classList.add("show"), 80 + i * 110);
    });
  }, []);

  const r = (i) => (node) => { els.current[i] = node; };

  const scrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="hero" aria-label="Introduction">
      {/* Decorative rings */}
      <div className="hring hr1" />
      <div className="hring hr2" />
      <div className="hring hr3" />

      <div className="hero-inner">
        {/* Left column */}
        <div>
          <div className="hero-eyebrow hero-enter" ref={r(0)}>
            <span />Software Engineer · Mumbai, India
          </div>

          <h1 className="hero-h1 hero-enter" ref={r(1)}>
            <span className="h1-a">Rohit</span>
            <span className="h1-b">Baranwal</span>
          </h1>

          <div ref={r(2)} className="hero-enter">
            <Typewriter />
          </div>

          <p className="hero-desc hero-enter" ref={r(3)}>
            Building <strong>high-performance backend systems</strong> and{" "}
            <strong>algorithmic trading engines</strong> with C#, ASP.NET Core,
            and modern web technologies. 2.5+ years crafting solutions that matter.
          </p>

          <div className="hero-btns hero-enter" ref={r(4)}>
            <a href="#projects" className="btn-p" onClick={scrollToProjects}>View My Work</a>
            <a href="https://linkedin.com/in/rohitbaranwal7" className="btn-o" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/Rohit-Baranwal"      className="btn-o" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>

          <div className="hero-metrics hero-enter" ref={r(5)}>
            {METRICS.map((m) => (
              <MetricCounter key={m.lbl} {...m} />
            ))}
          </div>
        </div>

        {/* Right column — animated orb */}
        <div ref={r(6)} className="hero-enter">
          <HeroOrb />
        </div>
      </div>
    </section>
  );
}
