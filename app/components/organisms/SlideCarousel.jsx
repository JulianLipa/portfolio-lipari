"use client";

import { useEffect, useRef, useState } from "react";
import MobileHeader from "./MobileHeader";
import { useLanguage } from "../../i18n/LanguageContext";
import { animateScroll } from "../../lib/animateScroll";

const nearestChildIndex = (el) => {
  const children = Array.from(el.children);
  const containerLeft = el.getBoundingClientRect().left;
  return children.reduce((closest, child, i) => {
    const childLeft = Math.abs(
      child.getBoundingClientRect().left - containerLeft,
    );
    const closestLeft = Math.abs(
      children[closest].getBoundingClientRect().left - containerLeft,
    );
    return childLeft < closestLeft ? i : closest;
  }, 0);
};

// Same eased glide as the hero CTA (see lib/animateScroll). It ends where
// `snap-center` rests, so re-enabling the snap never nudges the scroll.
export const scrollChildIntoView = (el, index) => {
  const children = Array.from(el.children);
  const clamped = Math.max(0, Math.min(index, children.length - 1));
  const child = children[clamped];
  if (!child) return;
  const c = child.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  const centered = c.left + c.width / 2 - (r.left + r.width / 2) + el.scrollLeft;
  const left = Math.max(0, Math.min(centered, el.scrollWidth - el.clientWidth));
  animateScroll(el, Math.round(left), { axis: "x", duration: 900 });
};

// Mobile: a horizontal snap carousel with a dot indicator in the header.
// Desktop (sm+): the slides stack using `desktopClassName`.
// `slides` is [{ key, node, className, id }]; `names` labels each slide's dot.
// `lockY` stops the slide row from scrolling vertically on mobile (each slide
// then scrolls, or not, inside its own card).
// Pass `homeHref` to make the header's home button a link instead of scrolling to slide 0.
export default function SlideCarousel({
  slides,
  names,
  desktopClassName = "",
  homeHref,
  lockY = false,
  className = "",
}) {
  const { t } = useLanguage();
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveIndex = () => {
    const el = scrollRef.current;
    if (!el || !el.children.length) return;
    setActiveIndex(nearestChildIndex(el));
  };

  useEffect(() => {
    updateActiveIndex();
    window.addEventListener("resize", updateActiveIndex);
    return () => window.removeEventListener("resize", updateActiveIndex);
  }, []);

  return (
    <div
      className={`w-full h-full flex flex-col sm:h-auto sm:block ${className}`}
    >
      <MobileHeader
        homeHref={homeHref}
        onHome={() => scrollChildIntoView(scrollRef.current, 0)}
        homeVisible={homeHref ? true : activeIndex !== 0}
      />

      {names.length > 1 && (
        // Mobile: the pager has its own row between the header and the cards.
        <div
          role="tablist"
          aria-label={t.home.carouselAriaLabel}
          className="mb-4 flex shrink-0 justify-center gap-1.5 sm:hidden"
        >
          {names.map((name, i) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={activeIndex === i}
              aria-label={t.home.goToSlide(name)}
              onClick={() => scrollChildIntoView(scrollRef.current, i)}
              className={`h-1 rounded-full transition-all duration-300 ${
                activeIndex === i ? "w-6 bg-(--negro)" : "w-3 bg-(--gris)"
              }`}
            />
          ))}
        </div>
      )}

      <div
        ref={scrollRef}
        onScroll={updateActiveIndex}
        className={`flex flex-row gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth p-8 -m-8 sm:p-0 sm:m-0 sm:w-full flex-1 min-h-0 sm:h-auto no-scrollbar sm:overflow-visible sm:snap-none ${lockY ? "overflow-y-hidden" : ""} ${desktopClassName}`}
      >
        {slides.map(({ key, id, node, className = "" }) => (
          <div
            key={key}
            id={id}
            className={`w-full h-full shrink-0 snap-center sm:h-fit! ${className}`}
          >
            {node}
          </div>
        ))}
      </div>
    </div>
  );
}
