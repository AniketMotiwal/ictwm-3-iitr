"use client";

import { useEffect } from "react";
import Lenis from "lenis";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Site-wide "water" feel:
 *  - Lenis inertial scrolling, so the page glides and settles like it is floating on water
 *  - a soft ripple that spreads out from every click / tap
 */
export default function WaterEffects() {
  useEffect(() => {
    if (reducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      anchors: { offset: -80 },
    });
    let raf = requestAnimationFrame(function loop(time) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    });

    // Pause scrolling while the mobile menu locks the body
    const mo = new MutationObserver(() => {
      if (document.body.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ["style"] });

    const onPointer = (e: PointerEvent) => {
      if (e.button !== 0) return;
      for (let i = 0; i < 2; i++) {
        const r = document.createElement("span");
        r.className = "water-ripple";
        r.style.left = `${e.clientX}px`;
        r.style.top = `${e.clientY}px`;
        r.style.animationDelay = `${i * 140}ms`;
        document.body.appendChild(r);
        r.addEventListener("animationend", () => r.remove());
      }
    };
    window.addEventListener("pointerdown", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener("pointerdown", onPointer);
      lenis.destroy();
    };
  }, []);

  return null;
}

/** Layered, gently moving waves used as a divider at the bottom of a section. */
export function WaveDivider({ color = "#ffffff", className = "" }: { color?: string; className?: string }) {
  const path =
    "M0 40 C 150 70 350 10 600 40 C 850 70 1050 10 1200 40 L 1200 80 L 0 80 Z";
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 overflow-hidden sm:h-20 ${className}`} aria-hidden>
      {[
        { op: 0.25, anim: "animate-wave-slow", y: "8px" },
        { op: 0.45, anim: "animate-wave-mid", y: "3px" },
        { op: 1, anim: "animate-wave-fast", y: "0px" },
      ].map((w, i) => (
        <svg
          key={i}
          viewBox="0 0 1200 80"
          preserveAspectRatio="none"
          className={`absolute left-0 h-full w-[200%] ${w.anim}`}
          style={{ opacity: w.op, bottom: w.y }}
        >
          <path d={path} fill={color} transform="scale(0.5 1)" />
          <path d={path} fill={color} transform="translate(600 0) scale(0.5 1)" />
        </svg>
      ))}
    </div>
  );
}
