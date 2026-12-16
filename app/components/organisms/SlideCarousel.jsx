"use client";

import { useEffect, useRef } from "react";
import { setHomeHeader } from "../../lib/homeHeaderStore";
import {
  scrollToItem,
  useScrollEdges,
  useSnapSettle,
} from "../../lib/hScroll";

// Whole pages, each centred. The shared scrolling rules live in lib/hScroll.
const PAGE = { align: "center", axis: "x" };
const isMobile = () => window.matchMedia("(max-width: 639.98px)").matches;

// Glides to the slide `delta` places from the one that contains `el`
// (end-of-page buttons: 1 = next, -1 = previous).
export const scrollToSiblingSlide = (el, delta) => {
  const slide = el.closest("[data-slide]");
  const row = slide?.parentElement;
  if (!row) return;
  scrollToItem(row, Array.from(row.children).indexOf(slide) + delta, PAGE);
};

// Mobile: a horizontal snap carousel; its dot pager lives in the header.
// Desktop (sm+): the slides stack using `desktopClassName`.
// `slides` is [{ key, node, className, id }]; `names` labels each slide's dot.
// `lockY` stops the slide row from scrolling vertically on mobile.
// `reportsHeader` (home only) publishes the active slide to the mobile header in
// AppShell, whose logo button then scrolls back to slide 0.
export default function SlideCarousel({
  slides,
  names,
  desktopClassName = "",
  reportsHeader = false,
  lockY = false,
  className = "",
}) {
  const scrollRef = useRef(null);
  const { index: activeIndex } = useScrollEdges(scrollRef, PAGE);
  // A page is always shown whole (mobile only; desktop stacks the slides).
  useSnapSettle(scrollRef, PAGE, isMobile);

  useEffect(() => {
    if (!reportsHeader) return;
    setHomeHeader({
      active: activeIndex,
      goFirst: () => scrollToItem(scrollRef.current, 0, PAGE),
    });
  }, [reportsHeader, activeIndex]);

  useEffect(() => {
    if (!reportsHeader) return;
    return () => setHomeHeader({ active: 0, goFirst: null });
  }, [reportsHeader]);

  // The pager is part of the mobile header (see MobileHeader): publish it.
  const multiple = names.length > 1;
  useEffect(() => {
    if (!multiple) return;
    setHomeHeader({
      pager: {
        names,
        active: activeIndex,
        go: (i) => scrollToItem(scrollRef.current, i, PAGE),
      },
    });
  }, [multiple, names, activeIndex]);

  useEffect(() => {
    if (!multiple) return;
    return () => setHomeHeader({ pager: null });
  }, [multiple]);

  return (
    <div
      className={`w-full h-full flex flex-col sm:h-auto sm:block ${className}`}
    >
      <div
        ref={scrollRef}
        className={`flex flex-row gap-8 overflow-x-auto overscroll-x-contain snap-x snap-mandatory no-scrollbar p-8 -m-8 max-sm:mb-0 max-sm:pb-0 max-sm:items-start sm:p-0 sm:m-0 sm:w-full flex-1 min-h-0 sm:h-auto sm:overflow-visible sm:snap-none ${lockY ? "overflow-y-hidden" : ""} ${desktopClassName}`}
      >
        {slides.map(({ key, id, node, className = "" }) => (
          <div
            key={key}
            id={id}
            data-slide=""
            className={`w-full h-fit max-h-full max-sm:flex max-sm:flex-col shrink-0 snap-center snap-always max-sm:pt-4 sm:h-fit! ${className}`}
          >
            {node}
          </div>
        ))}
      </div>
    </div>
  );
}
