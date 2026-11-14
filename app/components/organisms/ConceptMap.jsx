"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import {
  EDGES,
  GROUPS,
  NODES,
  TALL_HEIGHT,
  layoutMap,
} from "../../data/universo";

const QUERY = "(min-width: 40rem)";
const subscribe = (cb) => {
  const q = window.matchMedia(QUERY);
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
};
const useWide = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => true,
  );

const groupOf = Object.fromEntries(
  GROUPS.flatMap((g) => [[g.id, g], ...NODES[g.id].map((id) => [id, g])]),
);
const layouts = { wide: layoutMap("wide"), tall: layoutMap("tall") };
const DRAG_THRESHOLD = 4; // px before a press becomes a drag
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Terms about design, clients and building software, linked like a mind map.
// Mouse: hover a term to light up what it connects to. Touch: tap a term (tap
// it again or the background to clear). Every term can be dragged around; the
// lines follow it. On phones the map is a tall canvas you scroll.
export default function ConceptMap() {
  const { t } = useLanguage();
  const u = t.about.universe;
  const wide = useWide();
  const base = layouts[wide ? "wide" : "tall"];
  const canvasRef = useRef(null);
  const drag = useRef(null);
  const [active, setActive] = useState(null);
  // Dragged terms: id -> percent offset from their layout position.
  const [offsets, setOffsets] = useState({});

  const pos = (id) => {
    const o = offsets[id];
    return o
      ? { x: clamp(base[id].x + o.x, 3, 97), y: clamp(base[id].y + o.y, 2, 98) }
      : base[id];
  };

  const linked = new Set(active ? [active] : []);
  EDGES.forEach(([a, b]) => {
    if (a === active) linked.add(b);
    if (b === active) linked.add(a);
  });
  const isOn = (id) => !active || linked.has(id);
  const label = (id) => (id === "center" ? u.center : u.groups[id] ?? u.nodes[id][0]);
  const blurb = active && (u.blurbs[active] ?? u.nodes[active]?.[1]);
  const related = active
    ? [...linked].filter((id) => id !== active && id !== "center" && !u.groups[id])
    : [];

  const onDown = (id) => (e) => {
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    drag.current = {
      id,
      x: e.clientX,
      y: e.clientY,
      from: offsets[id] ?? { x: 0, y: 0 },
      moved: false,
    };
  };
  const onMove = (id) => (e) => {
    const d = drag.current;
    if (!d || d.id !== id) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
    d.moved = true;
    const rect = canvasRef.current.getBoundingClientRect();
    setOffsets((o) => ({
      ...o,
      [id]: {
        x: d.from.x + (dx / rect.width) * 100,
        y: d.from.y + (dy / rect.height) * 100,
      },
    }));
  };
  const onUp = (id) => (e) => {
    const d = drag.current;
    drag.current = null;
    // A tap (not a drag) on touch pins the term; the mouse already hovers.
    if (d && !d.moved && e.pointerType !== "mouse")
      setActive((a) => (a === id ? null : id));
  };

  const node = (id, kind) => {
    const selected = active === id;
    const filled = selected || kind === "hub";
    const size =
      kind === "hub"
        ? "px-3 py-1.5 text-[13px] font-semibold sm:text-sm sm:px-4"
        : "px-2 py-1 text-[11px] sm:px-3 sm:text-[13px]";
    return (
      <button
        key={id}
        type="button"
        aria-pressed={selected}
        // The mouse tag (CursorTag) shows the term's blurb while hovering.
        data-cursor-tip={wide ? (u.blurbs[id] ?? u.nodes[id]?.[1]) : undefined}
        onPointerDown={onDown(id)}
        onPointerMove={onMove(id)}
        onPointerUp={onUp(id)}
        onPointerCancel={() => (drag.current = null)}
        onPointerEnter={(e) => e.pointerType === "mouse" && setActive(id)}
        onPointerLeave={(e) =>
          e.pointerType === "mouse" && !drag.current && setActive(null)
        }
        onClick={(e) => e.detail === 0 && setActive((a) => (a === id ? null : id))}
        onFocus={() => setActive(id)}
        onBlur={() => setActive(null)}
        style={{
          left: `${pos(id).x}%`,
          top: `${pos(id).y}%`,
          borderColor: groupOf[id].color,
          backgroundColor: filled ? groupOf[id].color : "var(--surface)",
          color: filled ? "#fff" : "var(--negro)",
          opacity: isOn(id) ? 1 : 0.2,
        }}
        className={`txt absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none select-none whitespace-nowrap rounded-full border focus-ring transition-[opacity,background-color,color] duration-300 active:cursor-grabbing ${size}`}
      >
        {label(id)}
      </button>
    );
  };

  return (
    <section
      data-cursor="universe"
      className="panel flex h-full flex-col sm:h-auto"
      aria-label={u.ariaLabel}
    >
      {/* The scroller sits inside the card's padding (see "Scrollbars" in STYLES.md). */}
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto scroll-thin sm:overflow-visible">
        <div className="shrink-0">
          <h2 className="titulo text-[1.625rem] leading-[1.15] sm:text-3xl">{u.title}</h2>
          <p className="txt mt-2 text-(--gris)">{u.lead}</p>
        </div>

        <div
          ref={canvasRef}
          onPointerDown={(e) => e.target === e.currentTarget && setActive(null)}
          style={wide ? undefined : { height: TALL_HEIGHT }}
          className="relative w-full shrink-0 sm:aspect-[5/4]"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {EDGES.map(([a, b]) => {
              const on = active && (a === active || b === active);
              const color = groupOf[a]?.color ?? groupOf[b].color;
              const cross = groupOf[a] !== groupOf[b] && a !== "center";
              return (
                <line
                  key={`${a}-${b}`}
                  x1={pos(a).x}
                  y1={pos(a).y}
                  x2={pos(b).x}
                  y2={pos(b).y}
                  stroke={on ? color : "var(--gris)"}
                  strokeWidth={on ? 2 : 1}
                  strokeOpacity={active ? (on ? 1 : 0.1) : cross ? 0.3 : 0.7}
                  vectorEffect="non-scaling-stroke"
                  style={{ transition: "stroke-opacity 300ms, stroke 300ms" }}
                />
              );
            })}
          </svg>
          <div
            style={{ left: `${base.center.x}%`, top: `${base.center.y}%` }}
            className="titulo pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--negro) px-4 py-2 text-base font-black text-(--surface)"
          >
            {u.center}
          </div>
          {GROUPS.map((g) => node(g.id, "hub"))}
          {GROUPS.flatMap((g) => NODES[g.id].map((id) => node(id, "leaf")))}
        </div>

        {/* Stays in view while the tall phone canvas scrolls. */}
        <div
          className="txt sticky bottom-0 z-20 mt-auto min-h-16 shrink-0 bg-(--surface) py-2"
          aria-live="polite"
        >
          {blurb ? (
            <>
              <p>{blurb}</p>
              {related.length > 0 && (
                <p className="mt-1 text-sm text-(--gris)">
                  {u.connects} {related.map((id) => u.nodes[id][0]).join(" · ")}
                </p>
              )}
            </>
          ) : (
            <p className="text-(--gris)">{u.hint}</p>
          )}
        </div>
      </div>
    </section>
  );
}
