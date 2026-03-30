// src/components/Nav.jsx
import { useState, useEffect, useRef, useCallback } from "react";
import { NAV_SECTIONS } from "../data/portfolioData";

export default function Nav({ activeSection }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navRef = useRef(null);

  // Shrink nav padding on scroll
  useEffect(() => {
    const update = () => {
      if (!navRef.current) return;
      const w    = window.innerWidth;
      const side = w > 1023 ? "72px" : w > 599 ? "28px" : "18px";
      navRef.current.style.padding = window.scrollY > 60 ? `11px ${side}` : `18px ${side}`;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    document.body.style.overflow = "";
  }, []);

  const toggleDrawer = () => {
    setDrawerOpen((v) => {
      document.body.style.overflow = !v ? "hidden" : "";
      return !v;
    });
  };

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    closeDrawer();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollTop = (e) => {
    e.preventDefault();
    closeDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* ── Mobile Drawer ── */}
      <div className={`mob-drawer${drawerOpen ? " open" : ""}`} id="mobDrawer">
        {NAV_SECTIONS.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            className={activeSection === id ? "mob-active" : ""}
            onClick={scrollTo(id)}
          >
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </a>
        ))}
        <button
          className="mob-hire"
          onClick={() => {
            window.location.href = "mailto:rohit_baranwal@outlook.com";
            closeDrawer();
          }}
        >
          Hire Me ✦
        </button>
      </div>

      {/* ── Desktop Nav ── */}
      <nav ref={navRef} id="mainNav">
        <a href="#hero" className="nav-logo" onClick={scrollTop}>RB_</a>

        <ul className="nav-links">
          {NAV_SECTIONS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={activeSection === id ? "active" : ""}
                onClick={scrollTo(id)}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        <a href="mailto:rohit_baranwal@outlook.com" className="nav-cta">Hire Me</a>

        <button
          className={`ham${drawerOpen ? " open" : ""}`}
          id="hamBtn"
          aria-label="Open menu"
          onClick={toggleDrawer}
        >
          <span /><span /><span />
        </button>
      </nav>
    </>
  );
}
