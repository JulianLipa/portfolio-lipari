"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToSiblingSlide } from "../organisms/SlideCarousel";
import { useLanguage } from "../../i18n/LanguageContext";

// One line of text that never wraps. If it does not fit, it glides to the left
// and back (pausing at both ends) so the whole text gets read; under reduced
// motion it simply wraps instead.
function MarqueeLabel({ text }) {
  const boxRef = useRef(null);
  const textRef = useRef(null);
  const [shift, setShift] = useState(0);

  useEffect(() => {
    const box = boxRef.current;
    const el = textRef.current;
    if (!box || !el) return;
    const measure = () =>
      setShift(Math.max(0, Math.ceil(el.offsetWidth - box.clientWidth)));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, [text]);

  return (
    <span ref={boxRef} className="block min-w-0 flex-1 overflow-hidden text-center">
      <span
        ref={textRef}
        className={`inline-block whitespace-nowrap motion-reduce:whitespace-normal ${shift ? "marquee-ping" : ""}`}
        style={
          shift
            ? { "--shift": `-${shift}px`, "--dur": `${Math.max(5, shift / 22 + 3)}s` }
            : undefined
        }
      >
        {text}
      </span>
    </span>
  );
}

// End-of-page navigation on mobile (hidden from `sm`, where every section is
// stacked on one page). `next` names the following page: a black pill like the
// hero CTA, 80% of the row. From the second page on, `prev` adds a 20% outlined
// button with a back arrow; on the last page (no `next`) it takes the whole
// row and names the page it goes back to. Both glide with the same eased scroll.
export default function NextSectionButton({ prev, next }) {
  const { t } = useLanguage();
  const back = (e) => scrollToSiblingSlide(e.currentTarget, -1);
  const forward = (e) => scrollToSiblingSlide(e.currentTarget, 1);
  const pill =
    "txt group flex min-h-10 min-w-0 cursor-pointer items-center justify-center gap-2 rounded-full border px-4 py-2 focus-ring";

  return (
    <div
      className={`mt-8 grid gap-2 sm:hidden ${
        prev && next ? "grid-cols-[1fr_4fr]" : "grid-cols-1"
      }`}
    >
      {prev && (
        <button
          type="button"
          onClick={back}
          aria-label={t.projects.backToSection(prev)}
          className={`${pill} border-(--gris) bg-(--surface) text-(--negro)`}
        >
          <span
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5"
          >
            ←
          </span>
          {!next && <MarqueeLabel text={prev} />}
        </button>
      )}
      {next && (
        <button
          type="button"
          onClick={forward}
          className={`${pill} border-(--negro) bg-(--negro) text-(--surface)`}
        >
          <MarqueeLabel text={next} />
          <span
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
          >
            →
          </span>
        </button>
      )}
    </div>
  );
}
