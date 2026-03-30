// src/components/Cursor.jsx
import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const creRef  = useRef(null);

  useEffect(() => {
    const isMouse = window.matchMedia("(pointer:fine)").matches;
    if (!isMouse) return;

    document.body.classList.add("has-mouse");

    const dot  = dotRef.current;
    const ring = ringRef.current;
    creRef.current = ring.querySelector(".cur-ring");

    let rx = 0, ry = 0, mx = 0, my = 0;

    // Dot follows cursor exactly
    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top  = my + "px";
    };
    document.addEventListener("mousemove", onMove);

    // Rainbow particle trails
    let lt = 0;
    const onTrail = (e) => {
      const now = Date.now();
      if (now - lt < 38) return;
      lt = now;
      const d   = document.createElement("div");
      d.className = "trail";
      d.style.left = e.clientX + "px";
      d.style.top  = e.clientY + "px";
      const h  = 188 + Math.random() * 85;
      const sz = (2 + Math.random() * 3) + "px";
      d.style.cssText += `;background:hsl(${h},100%,70%);box-shadow:0 0 8px hsl(${h},100%,70%);width:${sz};height:${sz}`;
      document.body.appendChild(d);
      setTimeout(() => { d.style.opacity = "0"; d.style.transform = "translate(-50%,-50%) scale(0)"; }, 60);
      setTimeout(() => d.remove(), 700);
    };
    document.addEventListener("mousemove", onTrail);

    // Ring follows with lerp
    function lerp() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + "px";
      ring.style.top  = ry + "px";
      requestAnimationFrame(lerp);
    }
    lerp();

    // Hover expand effect on interactive elements
    const addHover = (el) => {
      el.addEventListener("mouseenter", () => creRef.current?.classList.add("hov"));
      el.addEventListener("mouseleave", () => creRef.current?.classList.remove("hov"));
    };
    document.querySelectorAll("a,button,.pc,.sk-card,.c-row").forEach(addHover);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mousemove", onTrail);
    };
  }, []);

  return (
    <>
      <div className="cur" ref={dotRef}  id="curDot">
        <div className="cur-dot" />
      </div>
      <div className="cur" ref={ringRef} id="curRing">
        <div className="cur-ring" />
      </div>
    </>
  );
}
