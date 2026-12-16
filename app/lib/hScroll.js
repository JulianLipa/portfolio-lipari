"use client";

import { useEffect, useRef, useState } from "react";
import { animateScroll } from "./animateScroll";

// One way to scroll every list of items in the app (page carousels, project
// cards, gallery, Spotify, "other projects"). Item lists
// share: native scroll-snap (`snap-x snap-mandatory` + `snap-start`/`snap-center`
// on the items), `no-scrollbar`, a 16px gap, the same eased glide for buttons
// and arrows (lib/animateScroll), one item per arrow click, and a safety net so
// a list never rests between two items. See STYLES.md → "Desplazamientos".
//
// align  "start"  the item sits at the start edge (rows of cards)
//        "center" the item is centred (whole-page carousels)
// axis   "x" | "y" | "auto" (auto: follow the list's flex-direction)

export const axisOf = (el, axis = "auto") =>
  axis !== "auto"
    ? axis
    : getComputedStyle(el).flexDirection.startsWith("column")
      ? "y"
      : "x";

const clamp = (n, lo, hi) => Math.max(lo, Math.min(n, hi));

// scrollLeft / scrollTop at which item `index` rests.
export function targetScroll(el, index, { align = "start", axis = "auto" } = {}) {
  const children = el.children;
  if (!children.length) return null;
  const child = children[clamp(index, 0, children.length - 1)];
  const ax = axisOf(el, axis);
  const start = ax === "x" ? "left" : "top";
  const size = ax === "x" ? "width" : "height";
  const current = ax === "x" ? el.scrollLeft : el.scrollTop;
  const max =
    ax === "x"
      ? el.scrollWidth - el.clientWidth
      : el.scrollHeight - el.clientHeight;
  const c = child.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  const raw =
    align === "center"
      ? c[start] + c[size] / 2 - (r[start] + r[size] / 2) + current
      : c[start] -
        r[start] +
        current -
        // A list with side padding rests its items after it.
        (parseFloat(
          getComputedStyle(el)[ax === "x" ? "scrollPaddingLeft" : "scrollPaddingTop"],
        ) || 0);
  return Math.round(clamp(raw, 0, Math.max(0, max)));
}

// Index of the item whose resting position is closest to where the list is.
export function nearestIndex(el, opts = {}) {
  const ax = axisOf(el, opts.axis);
  const current = ax === "x" ? el.scrollLeft : el.scrollTop;
  let best = 0;
  let bestDist = Infinity;
  for (let i = 0; i < el.children.length; i++) {
    const d = Math.abs(targetScroll(el, i, opts) - current);
    if (d < bestDist) {
      best = i;
      bestDist = d;
    }
  }
  return best;
}

export function scrollToItem(el, index, opts = {}) {
  const to = targetScroll(el, index, opts);
  if (to === null) return Promise.resolve();
  return animateScroll(el, to, { axis: axisOf(el, opts.axis), duration: 900 });
}

// One item per click, relative to the one the list rests on.
export const stepItem = (el, dir, opts = {}) =>
  scrollToItem(el, nearestIndex(el, opts) + dir, opts);

// Is there more to scroll in each direction (arrows' disabled state) and which
// item the list is on (pager dots). Re-read on scroll and on resize; `deps`
// re-subscribes when the list's items change.
export function useScrollEdges(ref, { align = "start", axis = "auto" } = {}, deps = []) {
  const [state, setState] = useState({ canPrev: false, canNext: true, index: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      if (!el.children.length) return;
      const ax = axisOf(el, axis);
      const pos = ax === "x" ? el.scrollLeft : el.scrollTop;
      const view = ax === "x" ? el.clientWidth : el.clientHeight;
      const total = ax === "x" ? el.scrollWidth : el.scrollHeight;
      setState({
        canPrev: pos > 0,
        canNext: pos + view < total - 1,
        index: nearestIndex(el, { align, axis }),
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    el.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, align, axis, ...deps]);
  return state;
}

// Safety net for `snap-mandatory`: when the scroll settles (no finger down, no
// scroll for 140ms) anywhere but on an item, glide to the nearest one. The
// eased glides end on an item, so they never trigger it. `enabled` is an
// optional module-level function so it can depend on the viewport.
export function useSnapSettle(ref, { align = "start", axis = "auto" } = {}, enabled) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const opts = { align, axis };
    let timer;
    let touching = false;
    const settle = () => {
      if (touching || (enabled && !enabled()) || !el.children.length) return;
      const ax = axisOf(el, axis);
      const overflow =
        ax === "x" ? el.scrollWidth > el.clientWidth : el.scrollHeight > el.clientHeight;
      if (!overflow) return;
      const index = nearestIndex(el, opts);
      const to = targetScroll(el, index, opts);
      const current = ax === "x" ? el.scrollLeft : el.scrollTop;
      if (to !== null && Math.abs(to - current) > 2) scrollToItem(el, index, opts);
    };
    const later = () => {
      clearTimeout(timer);
      timer = setTimeout(settle, 140);
    };
    const down = () => {
      touching = true;
      clearTimeout(timer);
    };
    const up = () => {
      touching = false;
      later();
    };
    el.addEventListener("scroll", later, { passive: true });
    el.addEventListener("touchstart", down, { passive: true });
    el.addEventListener("touchend", up, { passive: true });
    el.addEventListener("touchcancel", up, { passive: true });
    return () => {
      clearTimeout(timer);
      el.removeEventListener("scroll", later);
      el.removeEventListener("touchstart", down);
      el.removeEventListener("touchend", up);
      el.removeEventListener("touchcancel", up);
    };
  }, [ref, align, axis, enabled]);
}
