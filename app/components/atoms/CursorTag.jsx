"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import { useCursorTagSetting } from "../../prefs/CursorTagContext";
import { photoHotspotAt } from "../../data/photoHotspots";
import { splitGraphemes } from "../../lib/graphemes";
import { timeSlot } from "../../lib/cursorTime";

const OFFSET = 18;
const EASE = 0.2;
const DISCLAIMER_MS = 6500;
const SAY_MS = 1800;
const DISCLAIMER_FLAG = "cursorTagDisclaimer";

// What the pointer is over: { key, tip }. `tip` is a literal label from a
// Tooltip (data-cursor-tip, wins over zones); otherwise `key` selects a message
// set from translations `cursor`. null = keep the tag hidden.
const targetFor = (el, x, y) => {
  if (!el?.closest) return null;
  const tipped = el.closest("[data-cursor-tip]");
  if (tipped)
    return {
      key: `tip:${tipped.dataset.cursorTip}`,
      tip: tipped.dataset.cursorTip,
    };
  // Buttons and links explain themselves (HoverTip): no chatter over them.
  if (el.closest("button, a, [role=slider]")) return null;
  const zone = el.closest("[data-cursor]");
  if (!zone) return null;
  const key = zone.dataset.cursor;
  // The mate counter's label reacts to how many mates there are.
  if (key === "mates") {
    const n = Number(zone.dataset.count);
    const emoji = n > 9 ? "🫪" : n > 7 ? "😳" : n > 5 ? "😵‍💫" : "";
    return { key: `mates-${emoji}`, mates: emoji };
  }
  // The profile photo has hotspots (mate, laptop…) inside it.
  if (key === "photo") {
    const spot = photoHotspotAt(zone.getBoundingClientRect(), x, y);
    return { key: spot ? `photo-${spot}` : "photo" };
  }
  return { key };
};

const HOVER = "(hover: hover) and (pointer: fine)";
const subscribeHover = (cb) => {
  const q = window.matchMedia(HOVER);
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
};

// Pill that trails the mouse: short messages in a few key zones plus the hover
// hints of every Tooltip. Pointer devices only; can be turned off in settings.
export default function CursorTag() {
  const { t } = useLanguage();
  const { enabled: allowed } = useCursorTagSetting();
  const copyRef = useRef(t.cursor);
  useEffect(() => {
    copyRef.current = t.cursor;
  });

  const canHover = useSyncExternalStore(subscribeHover, () => window.matchMedia(HOVER).matches, () => false);
  const [text, setText] = useState("");
  const [visible, setVisible] = useState(false);
  const [pop, setPop] = useState(0);
  const tagRef = useRef(null);
  const shown = useRef(false);
  const pos = useRef({ x: -200, y: -200, tx: -200, ty: -200 });
  const state = useRef({ key: null, last: "", holdUntil: 0 });

  const active = canHover && allowed;

  useEffect(() => {
    if (!active) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const s = state.current;
    let raf = 0;
    let holdTimer;

    // The frame loop only runs while the tag is still easing toward the
    // pointer; it stops once it has arrived and restarts on the next move.
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const show = (value, key) => {
      s.key = key;
      if (value !== s.last) setPop((n) => n + 1);
      s.last = value;
      setText(value);
    };

    const pickFor = (target) => {
      if (target.tip) return show(target.tip, target.key);
      if (target.mates !== undefined)
        return show(
          `${copyRef.current.matesLabel} ${target.mates}`.trim(),
          target.key,
        );
      const copy = copyRef.current;
      // The hero background also gets lines for the time of day.
      const list =
        target.key === "hero"
          ? [...copy.hero, ...copy.time[timeSlot()]]
          : copy[target.key];
      const options = list.filter((x) => x !== s.last);
      show(options[Math.floor(Math.random() * options.length)], target.key);
    };

    const hide = () => {
      s.key = null;
      shown.current = false;
      setVisible(false);
    };

    // Pins `value` for `ms`, then lets the zone under the pointer take over.
    const hold = (value, key, ms) => {
      clearTimeout(holdTimer);
      s.holdUntil = Date.now() + ms;
      show(value, key);
      holdTimer = setTimeout(() => {
        s.holdUntil = 0;
        s.key = null; // re-evaluate on the next move
      }, ms);
    };

    // First time the tag appears in a session: say how to turn it off.
    const maybeDisclaimer = () => {
      try {
        if (window.sessionStorage.getItem(DISCLAIMER_FLAG)) return false;
        window.sessionStorage.setItem(DISCLAIMER_FLAG, "1");
      } catch {
        return false;
      }
      hold(copyRef.current.disclaimer, "disclaimer", DISCLAIMER_MS);
      return true;
    };

    // Other components can make the tag say something ("cursortag:say").
    const onSay = (e) => {
      const list = copyRef.current[e.detail?.key];
      if (!list) return;
      const p = pos.current;
      if (!shown.current) {
        shown.current = true;
        p.x = p.tx;
        p.y = p.ty;
        setVisible(true);
      }
      wake();
      hold(
        list[Math.floor(Math.random() * list.length)],
        `say:${e.detail.key}`,
        SAY_MS,
      );
    };

    const onMove = (e) => {
      const p = pos.current;
      p.tx = e.clientX;
      p.ty = e.clientY;
      wake();
      const target = targetFor(e.target, e.clientX, e.clientY);
      const holding = Date.now() < s.holdUntil;
      if (!target && !holding) {
        if (shown.current) hide();
        return;
      }
      if (!shown.current) {
        shown.current = true;
        p.x = e.clientX;
        p.y = e.clientY;
        setVisible(true);
        if (maybeDisclaimer()) return;
      }
      if (holding) return;
      if (!target) return hide();
      if (target.key !== s.key) pickFor(target);
    };

    // Easter egg: hammering the photo.
    let clicks = [];
    const onDown = (e) => {
      if (!e.target.closest?.("[data-cursor=photo]")) return;
      const now = Date.now();
      clicks = [...clicks.filter((c) => now - c < 2000), now];
      if (clicks.length >= 5) {
        clicks = [];
        pickFor({ key: "photo-clicks" });
      }
    };

    const onLeave = (e) => {
      if (!e.relatedTarget) hide();
    };

    const tick = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * (reduced ? 1 : EASE);
      p.y += (p.ty - p.y) * (reduced ? 1 : EASE);
      const el = tagRef.current;
      if (el) {
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const flipX = p.x + OFFSET + w > window.innerWidth - 8;
        const flipY = p.y + OFFSET + h > window.innerHeight - 8;
        const x = flipX ? p.x - OFFSET - w : p.x + OFFSET;
        const y = flipY ? p.y - OFFSET - h : p.y + OFFSET;
        // Whole pixels: fractional offsets make the text (and accents) blurry.
        el.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
      }
      const settled =
        Math.abs(p.tx - p.x) < 0.1 && Math.abs(p.ty - p.y) < 0.1;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("cursortag:say", onSay);
    document.addEventListener("mouseout", onLeave);
    wake();
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("cursortag:say", onSay);
      document.removeEventListener("mouseout", onLeave);
      cancelAnimationFrame(raf);
      clearTimeout(holdTimer);
      shown.current = false;
      setVisible(false);
    };
  }, [active]);

  // Language switch: drop the cached pick so the next move uses the new copy.
  useEffect(() => {
    state.current.last = "";
    if (Date.now() >= state.current.holdUntil) state.current.key = null;
  }, [t]);

  if (!active) return null;

  return (
    <div
      ref={tagRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-300 transition-opacity duration-200 ${
        visible && text ? "opacity-100" : "opacity-0"
      }`}
      style={{ willChange: "transform" }}
    >
      <div
        key={pop}
        className={`cursor-tag txt rounded-lg ${
          text.length > 40 ? "w-max max-w-[19rem] whitespace-normal" : "whitespace-nowrap"
        } bg-[#0445af] px-3 py-1.5 text-sm font-semibold text-white shadow-lg`}
      >
        {(() => {
          // Words stay whole when long text wraps; chars animate one by one.
          let i = 0;
          return text.split(" ").map((word, w) => (
            <span key={w}>
              {w > 0 && " "}
              <span className="inline-block whitespace-nowrap">
                {splitGraphemes(word).map((char) => (
                  <span
                    key={i}
                    className="animate-char-sweep inline-block"
                    style={{ animationDelay: `${i++ * 12}ms` }}
                  >
                    {char}
                  </span>
                ))}
              </span>
            </span>
          ));
        })()}
      </div>
    </div>
  );
}
