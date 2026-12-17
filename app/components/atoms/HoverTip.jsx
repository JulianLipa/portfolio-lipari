"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "../../i18n/LanguageContext";

const DELAY = 1000;
const TARGETS = "button, a[href], [role=button], [role=slider]";

// Links are described by where they lead.
const byHref = (href) => {
  if (href.startsWith("mailto:")) return "mail";
  if (/instagram\.com/.test(href)) return "instagram";
  if (/(twitter|x)\.com/.test(href)) return "twitter";
  if (/linkedin\.com/.test(href)) return "linkedin";
  if (/github\.com/.test(href)) return "github";
  if (/spotify\.com/.test(href)) return "spotify";
  if (/\.pdf$/.test(href)) return "cv";
  if (/\/contacto$/.test(href)) return "contact";
  if (/\/sobre-mi$/.test(href)) return "about";
  if (/\/proyectos\//.test(href)) return "project";
  if (/#proyectos$/.test(href)) return "projects";
  if (/^\/(es|en)\/?$/.test(href)) return "home";
  if (href.startsWith("#")) return "anchor";
  return href.startsWith("http") ? "external" : null;
};

// RollText draws its label twice; the text for one copy is enough.
const labelOf = (el) => {
  const label = el.getAttribute("aria-label");
  if (label) return label;
  const text = el.textContent.trim();
  const half = text.slice(0, text.length / 2);
  return half + half === text ? half : text;
};

// After a second over any button or link, a box says what it does. One
// listener for the whole site; `data-tip="key"` picks a text from `t.tips`.
export default function HoverTip() {
  const { t } = useLanguage();
  const boxRef = useRef(null);
  const tips = useRef(t.tips);
  useEffect(() => {
    tips.current = t.tips;
  });

  useEffect(() => {
    const box = boxRef.current;
    let timer;
    let current = null;
    let pressed = null; // just clicked: no tip until the pointer goes elsewhere

    const hide = () => {
      clearTimeout(timer);
      current = null;
      if (box.matches(":popover-open")) box.hidePopover();
    };

    const show = (el) => {
      if (!el.isConnected || !box.showPopover) return;
      const key = el.dataset.tip || byHref(el.getAttribute("href") ?? "");
      const label = labelOf(el);
      const text = tips.current[key] ?? label;
      if (!text) return;
      box.textContent = text;
      // Popover: it sits above everything, the fullscreen dialog included.
      box.showPopover();
      const r = el.getBoundingClientRect();
      const { offsetWidth: w, offsetHeight: h } = box;
      box.style.left = `${Math.min(innerWidth - w - 8, Math.max(8, r.left + r.width / 2 - w / 2))}px`;
      box.style.top = `${r.bottom + h + 16 > innerHeight ? r.top - h - 8 : r.bottom + 8}px`;
    };

    const arm = (el) => {
      if (el !== pressed) pressed = null;
      if (el === current || (el && el === pressed)) return;
      hide();
      if (!el) return;
      current = el;
      timer = setTimeout(() => show(el), DELAY);
    };

    const over = (e) => e.pointerType !== "touch" && arm(e.target.closest?.(TARGETS) ?? null);
    const focus = (e) => e.target.matches?.(":focus-visible") && arm(e.target.closest(TARGETS));
    const press = (e) => {
      hide();
      pressed = e.target.closest?.(TARGETS) ?? null;
    };
    const key = (e) => e.key === "Escape" && hide();

    const events = [
      ["pointerover", over],
      ["focusin", focus],
      ["focusout", hide],
      ["pointerdown", press],
      ["keydown", key],
      ["scroll", hide],
    ];
    events.forEach(([name, fn]) => document.addEventListener(name, fn, true));
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      hide();
      events.forEach(([name, fn]) => document.removeEventListener(name, fn, true));
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return <div ref={boxRef} popover="manual" role="tooltip" className="hover-tip txt" />;
}
