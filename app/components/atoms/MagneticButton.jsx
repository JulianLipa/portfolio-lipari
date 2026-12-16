"use client";

import { useEffect, useRef } from "react";

// How close (px) the pointer has to be before the button is pulled, and how far
// it follows.
const REACH = 70;
const PULL = 0.3;
// The pull is capped: to the right there is only a 12px gap to the next button.
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

// The brand CTA as a magnet: it leans towards a nearby mouse and its warm glow
// sits under the pointer (--mx / --my, see .btn-magnet). Mouse only; touch and
// reduced motion get a plain button.
export default function MagneticButton({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const wrap = ref.current;
    const el = wrap?.firstElementChild;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const move = (e) => {
      if (!fine.matches) return;
      // The wrapper never moves, so measuring it cannot feed back on itself.
      const r = wrap.getBoundingClientRect();
      // Never slide over a neighbouring control the pointer is aiming at.
      const aimed = e.target.closest?.("a, button");
      const near =
        (!aimed || aimed === el) &&
        e.clientX > r.left - REACH &&
        e.clientX < r.right + REACH &&
        e.clientY > r.top - REACH &&
        e.clientY < r.bottom + REACH;
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
      el.style.translate =
        near && !still.matches
          ? `${clamp((e.clientX - r.left - r.width / 2) * PULL, -14, 6)}px ${clamp((e.clientY - r.top - r.height / 2) * PULL, -8, 8)}px`
          : "";
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <span ref={ref} className={`inline-flex ${className}`}>
      {children}
    </span>
  );
}
