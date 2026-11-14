"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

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
  const [offset, setOffset] = useState(0);
  const [height, setHeight] = useState(0);
  const itemRefs = useRef([]);
  const textRefs = useRef([]);

  const measure = () => {
    const current = itemRefs.current[index];
    if (!current) return;
    setOffset(current.offsetTop);
    // Always as tall as the tallest word, so the title (and the panel around
    // it) never changes height while the words rotate.
    setHeight(Math.max(...textRefs.current.map((el) => el?.offsetHeight ?? 0)));
  };

  useLayoutEffect(() => {
    measure();
  }, [index, words]);

  // Web fonts change line widths: measure again once they are in.
  useEffect(() => {
    document.fonts?.ready.then(measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [index]);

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
    <span
      className={`relative inline-block align-bottom max-w-full ${className}`}
    >
      {/* Static text for assistive tech and reduced-motion users: the
          animation below is decorative and hidden from the a11y tree. */}
      <span className={reducedMotion ? "" : "sr-only"}>
        {reducedMotion ? words[0] : words.join(", ")}
      </span>

      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="block overflow-hidden align-bottom"
          style={{
            // Before the first measure (server HTML / first paint) show just the
            // first word's line; without a height every word would be visible.
            height: height || "1.2em",
          }}
        >
          <span
            className={`flex flex-col ${
              animate ? "transition-transform ease-in-out" : ""
            }`}
            style={{
              transform: `translateY(-${offset}px)`,
              transitionDuration: animate ? `${TRANSITION_MS}ms` : "0ms",
            }}
          >
            {items.map((word, i) => (
              // Every word gets a slot as tall as the tallest one, so the next
              // word starts exactly where the window ends and never peeks in
              // under a shorter (one-line) word.
              <span
                key={i}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className="block shrink-0 overflow-hidden"
                style={{ height: height || undefined }}
              >
                <span
                  ref={(el) => {
                    textRefs.current[i] = el;
                  }}
                  className="block leading-[1.2em] break-words"
                >
                  {word}
                </span>
              </span>
            ))}
          </span>
        </span>
      )}
    </span>
  );
}
