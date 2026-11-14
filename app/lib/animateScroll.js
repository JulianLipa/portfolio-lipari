// Eased scroll (native `behavior: "smooth"` has no easing control).
// Animates one axis of a scroller from where it is to `to`, with an
// ease-in-out curve. Temporarily disables CSS scroll snapping and
// `scroll-behavior` so the browser does not fight each frame, then restores
// them (snap settles on the final position). Respects reduced motion.
const easeInOutCubic = (p) =>
  p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

export function animateScroll(el, to, { axis = "x", duration = 900 } = {}) {
  const prop = axis === "x" ? "scrollLeft" : "scrollTop";
  const scroller = el === window ? document.scrollingElement : el;
  const from = scroller[prop];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || Math.abs(to - from) < 1) {
    scroller[prop] = to;
    return Promise.resolve();
  }

  const style = scroller.style;
  const prev = { snap: style.scrollSnapType, behavior: style.scrollBehavior };
  style.scrollSnapType = "none";
  style.scrollBehavior = "auto";

  return new Promise((resolve) => {
    const start = performance.now();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      scroller[prop] = to;
      style.scrollSnapType = prev.snap;
      style.scrollBehavior = prev.behavior;
      resolve();
    };
    const step = (now) => {
      if (done) return;
      const p = Math.min(1, (now - start) / duration);
      scroller[prop] = from + (to - from) * easeInOutCubic(p);
      if (p < 1) requestAnimationFrame(step);
      else finish();
    };
    requestAnimationFrame(step);
    // Safety net if frames are throttled (background tab).
    setTimeout(finish, duration + 250);
  });
}
