"use client";

import { useEffect } from "react";

// Touch feedback: every clickable element (links, buttons, cards, chips,
// summaries, anything with a pointer cursor) shrinks slightly and returns.
// One delegated listener for the whole site; the animation (.tap-bounce in
// globals.css) always plays in full, even on a very quick tap. Mouse users
// keep their hover states, so only touch/pen pointers trigger it.
// `data-tap-host` on an ancestor moves the animation to that element.
const TARGETS = [
  "a[href]",
  "button",
  "summary",
  "label:has(input[type=radio])",
  "label:has(input[type=checkbox])",
  '[role="button"]',
  '[role="link"]',
  '[role="tab"]',
  '[class*="cursor-pointer"]',
  '[class*="cursor-zoom"]',
].join(",");

export default function TapFeedback() {
  useEffect(() => {
    const onDown = (e) => {
      if (e.pointerType === "mouse") return;
      const hit = e.target instanceof Element ? e.target.closest(TARGETS) : null;
      if (!hit || hit.disabled || hit.getAttribute("aria-disabled") === "true")
        return;
      // A control inside a bordered card can hand the effect to the whole card
      // with data-tap-host (e.g. FaqItem): the card shrinks, not just the text.
      // (data-tap-self opts a control out: it animates alone.)
      const el = hit.hasAttribute("data-tap-self")
        ? hit
        : (hit.closest("[data-tap-host]") ?? hit);
      // `scale` has no effect on inline boxes, and forcing them to
      // inline-block would reflow the text around them: skip text links.
      if (getComputedStyle(el).display === "inline") return;
      // Restart the animation if the same control is tapped again quickly.
      el.classList.remove("tap-bounce");
      void el.offsetWidth;
      el.classList.add("tap-bounce");
      el.addEventListener(
        "animationend",
        () => el.classList.remove("tap-bounce"),
        { once: true },
      );
    };
    document.addEventListener("pointerdown", onDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);
  return null;
}
