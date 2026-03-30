// src/hooks/usePortfolioHooks.js
// ─── All custom hooks ────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from "react";
import { NAV_SECTIONS } from "../data/portfolioData";

// ── Scroll Reveal: adds .show to .rv / .rv2 / .rv3 elements on viewport entry
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("show");
        }),
      { threshold: 0.07, rootMargin: "0px 0px -20px 0px" }
    );

    document.querySelectorAll(".rv,.rv2,.rv3").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("show");
      else observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}

// ── Skill Bars: triggers .br-f.on when skill card scrolls into view
export function useSkillBars() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting)
            e.target.querySelectorAll(".br-f").forEach((b) => b.classList.add("on"));
        }),
      { threshold: 0.15 }
    );

    document.querySelectorAll(".sk-card").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ── Active Section + Nebula Parallax: tracks which section is in view
export function useActiveSection() {
  const [active, setActive] = useState("hero");
  const n1 = useRef(null);
  const n2 = useRef(null);

  useEffect(() => {
    n1.current = document.querySelector(".n1");
    n2.current = document.querySelector(".n2");

    const handler = () => {
      const s = window.scrollY;
      let cur = "hero";

      NAV_SECTIONS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 130) cur = id;
      });

      setActive(cur);

      if (n1.current)
        n1.current.style.transform = `translate(${s * 0.018}px,${-s * 0.02}px)`;
      if (n2.current)
        n2.current.style.transform = `translate(${-s * 0.01}px,${s * 0.014}px)`;
    };

    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return active;
}

// ── Animated Counter: counts up from 0 to val when element enters viewport
export function useCounter(val, dec) {
  const [display, setDisplay] = useState("0");
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const dur = 1800;
          const start = Date.now();
          const tick = () => {
            const p = Math.min((Date.now() - start) / dur, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            setDisplay((val * ease).toFixed(dec));
            if (p < 1) requestAnimationFrame(tick);
            else setDisplay(val.toFixed(dec));
          };
          tick();
        }
      },
      { threshold: 0.25 }
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [val, dec]);

  return { display, ref };
}
