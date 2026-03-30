// src/App.jsx
// ─── Root component — wires everything together ───────────────────────────────

import "./styles/global.css";

import StarCanvas      from "./components/StarCanvas";
import Cursor          from "./components/Cursor";
import ScrollProgress  from "./components/ScrollProgress";
import PageDots        from "./components/PageDots";
import Nav             from "./components/Nav";
import Footer          from "./components/Footer";

import Hero            from "./components/sections/Hero";
import About           from "./components/sections/About";
import Skills          from "./components/sections/Skills";
import Experience      from "./components/sections/Experience";
import Projects        from "./components/sections/Projects";
import Contact         from "./components/sections/Contact";

import { useActiveSection, useScrollReveal } from "./hooks/usePortfolioHooks";

export default function App() {
  const activeSection = useActiveSection(); // tracks scroll + nebula parallax
  useScrollReveal();                        // fires .show on .rv / .rv2 / .rv3

  return (
    <>
      {/* ── Background layer ── */}
      <StarCanvas />
      <div className="neb n1" />
      <div className="neb n2" />
      <div className="neb n3" />

      {/* ── UI chrome ── */}
      <Cursor />
      <ScrollProgress />
      <PageDots activeSection={activeSection} />
      <Nav     activeSection={activeSection} />

      {/* ── Page sections ── */}
      <main>
        <Hero />
        <div className="sep" />
        <About />
        <div className="sep" />
        <Skills />
        <div className="sep" />
        <Experience />
        <div className="sep" />
        <Projects />
        <div className="sep" />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
