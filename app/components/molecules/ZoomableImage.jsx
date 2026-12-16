"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";

const MAX_ZOOM = 8; // relative to the "fit" scale
const DOUBLE_TAP_MS = 300;
const TAP_SLOP = 6; // px a pointer may move and still count as a tap

// Image that zooms and pans inside its own box (pinch, drag, wheel, double-tap,
// buttons) without zooming the page: the box sets `touch-action: none`, so the
// browser never treats gestures on it as page zoom or scroll.
export default function ZoomableImage({ src, alt }) {
  const { t } = useLanguage();
  const boxRef = useRef(null);
  const imgRef = useRef(null);
  const [view, setView] = useState({ s: 1, x: 0, y: 0 });
  const viewRef = useRef(view);
  const fitRef = useRef(1); // scale at which the whole image fits the box
  const pointers = useRef(new Map());
  const lastPinch = useRef(null);
  const tap = useRef({ time: 0, x: 0, y: 0, moved: false });

  const commit = useCallback((next) => {
    const box = boxRef.current;
    const img = imgRef.current;
    if (!box || !img?.naturalWidth) return;
    const { clientWidth: cw, clientHeight: ch } = box;
    const s = Math.min(
      fitRef.current * MAX_ZOOM,
      Math.max(fitRef.current, next.s),
    );
    const w = img.naturalWidth * s;
    const h = img.naturalHeight * s;
    // Smaller than the box on an axis: center it; otherwise keep the edges covered.
    const x = w <= cw ? (cw - w) / 2 : Math.min(0, Math.max(cw - w, next.x));
    const y = h <= ch ? (ch - h) / 2 : Math.min(0, Math.max(ch - h, next.y));
    viewRef.current = { s, x, y };
    setView(viewRef.current);
  }, []);

  // Zoom to `s`, keeping the content under (px, py) (box coordinates) fixed.
  const zoomAt = useCallback(
    (px, py, s) => {
      const v = viewRef.current;
      const k = s / v.s;
      commit({ s, x: px - (px - v.x) * k, y: py - (py - v.y) * k });
    },
    [commit],
  );

  const fit = useCallback(() => {
    const box = boxRef.current;
    const img = imgRef.current;
    // Hidden (e.g. resized past the mobile breakpoint): nothing to fit into.
    if (!box || !img?.naturalWidth || !box.clientWidth || !box.clientHeight)
      return;
    const wasFit = viewRef.current.s <= fitRef.current + 1e-6;
    fitRef.current = Math.min(
      box.clientWidth / img.naturalWidth,
      box.clientHeight / img.naturalHeight,
    );
    commit(wasFit ? { s: fitRef.current, x: 0, y: 0 } : viewRef.current);
  }, [commit]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    // React's onWheel is passive; preventDefault needs a native listener.
    const onWheel = (e) => {
      e.preventDefault();
      const r = box.getBoundingClientRect();
      zoomAt(
        e.clientX - r.left,
        e.clientY - r.top,
        viewRef.current.s * Math.exp(-e.deltaY * 0.002),
      );
    };
    box.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      observer.disconnect();
      box.removeEventListener("wheel", onWheel);
    };
  }, [fit, zoomAt]);

  const local = (e) => {
    const r = boxRef.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onPointerDown = (e) => {
    boxRef.current.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, local(e));
    if (pointers.current.size === 1) {
      tap.current = { ...tap.current, moved: false, start: local(e) };
    } else {
      tap.current.moved = true;
      lastPinch.current = null;
    }
  };

  const onPointerMove = (e) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const cur = local(e);
    pointers.current.set(e.pointerId, cur);
    const v = viewRef.current;

    if (pointers.current.size === 1) {
      const { start } = tap.current;
      if (Math.hypot(cur.x - start.x, cur.y - start.y) > TAP_SLOP) {
        tap.current.moved = true;
      }
      commit({ s: v.s, x: v.x + cur.x - prev.x, y: v.y + cur.y - prev.y });
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const last = lastPinch.current;
      if (last && last.dist > 0) {
        const s = v.s * (dist / last.dist);
        const k =
          Math.min(fitRef.current * MAX_ZOOM, Math.max(fitRef.current, s)) /
          v.s;
        // Content point that was under the previous midpoint follows the new one.
        commit({
          s: v.s * k,
          x: mid.x - (last.mid.x - v.x) * k,
          y: mid.y - (last.mid.y - v.y) * k,
        });
      }
      lastPinch.current = { dist, mid };
    }
  };

  const onPointerUp = (e) => {
    const wasSingle = pointers.current.size === 1;
    pointers.current.delete(e.pointerId);
    lastPinch.current = null;
    if (!wasSingle || tap.current.moved) return;

    // Double tap toggles between "fit" and 3x at the tapped point.
    const p = local(e);
    const now = Date.now();
    const prev = tap.current;
    if (
      now - prev.time < DOUBLE_TAP_MS &&
      Math.hypot(p.x - prev.x, p.y - prev.y) < 30
    ) {
      const zoomed = viewRef.current.s > fitRef.current * 1.05;
      zoomAt(p.x, p.y, zoomed ? fitRef.current : fitRef.current * 3);
      tap.current = { ...tap.current, time: 0 };
    } else {
      tap.current = { ...tap.current, time: now, x: p.x, y: p.y };
    }
  };

  const center = () => {
    const box = boxRef.current;
    return { x: box.clientWidth / 2, y: box.clientHeight / 2 };
  };
  const step = (factor) => {
    const c = center();
    zoomAt(c.x, c.y, viewRef.current.s * factor);
  };

  const controlClass =
    "flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-(--gris) bg-(--surface) text-(--negro) text-lg leading-none focus-ring";

  return (
    <div className="relative h-full w-full">
      <div
        ref={boxRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="h-full w-full touch-none overflow-hidden select-none"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          onLoad={fit}
          draggable={false}
          className="absolute top-0 left-0 max-w-none origin-top-left"
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`,
          }}
        />
      </div>

      <div className="absolute right-3 bottom-3 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => step(1.6)}
          aria-label={t.projects.zoomIn}
          className={controlClass}
        >
          +
        </button>
        <button
          type="button"
          onClick={() => step(1 / 1.6)}
          aria-label={t.projects.zoomOut}
          className={controlClass}
        >
          −
        </button>
        <button
          type="button"
          onClick={fit}
          aria-label={t.projects.zoomReset}
          className={`${controlClass} text-xs font-semibold`}
        >
          1:1
        </button>
      </div>
    </div>
  );
}
