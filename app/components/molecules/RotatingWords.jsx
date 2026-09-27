"use client";

import { useEffect, useState } from "react";

const DEFAULT_WORDS = [
  "las metas de tu negocio",
  "insights de la industria",
  "objetivos medibles",
  "optimización de procesos",
  "datos del sector",
  "el crecimiento de tu marca",
  "experiencias memorables",
];

const TRANSITION_MS = 500;

export default function RotatingWords({
  words = DEFAULT_WORDS,
  interval = 2200,
  className = "",
}) {
  const items = [...words, words[0]];
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    const handleChange = (e) => setReducedMotion(e.matches);
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, interval);
    return () => clearInterval(id);
  }, [interval, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || index !== items.length - 1) return;
    const resetTimeout = setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, TRANSITION_MS);
    return () => clearTimeout(resetTimeout);
  }, [index, items.length, reducedMotion]);

  useEffect(() => {
    if (animate) return;
    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => setAnimate(true));
      return () => cancelAnimationFrame(raf2);
    });
    return () => cancelAnimationFrame(raf1);
  }, [animate]);

  return (
    <span className={`relative inline-block align-bottom ${className}`}>
      {/* Static text for assistive tech and reduced-motion users: the
          animation below is decorative and hidden from the a11y tree. */}
      <span className={reducedMotion ? "" : "sr-only"}>
        {reducedMotion ? words[0] : words.join(", ")}
      </span>

      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="inline-block h-[1.2em] overflow-hidden align-bottom"
        >
          <span
            className={`flex flex-col ${
              animate ? "transition-transform ease-in-out" : ""
            }`}
            style={{
              transform: `translateY(-${(index * 100) / items.length}%)`,
              transitionDuration: animate ? `${TRANSITION_MS}ms` : "0ms",
            }}
          >
            {items.map((word, i) => (
              <span
                key={i}
                className="h-[1.2em] leading-[1.2em] whitespace-nowrap"
              >
                {word}
              </span>
            ))}
          </span>
        </span>
      )}
    </span>
  );
}
