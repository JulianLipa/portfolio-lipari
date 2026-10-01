"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Hover hints are rendered by <CursorTag> (the blue pill that follows the
// mouse): this wrapper just exposes `label` through `data-cursor-tip`.
// For keyboard focus (and touch, where there is no hover) it shows the same
// blue pill anchored under the control.
export default function Tooltip({ label, children, className = "" }) {
  const [visible, setVisible] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef = useRef(null);
  const tooltipId = useId();

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(query.matches);
    const handleChange = (e) => setCanHover(e.matches);
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  const show = (e) => {
    const keyboard = e.target.matches?.(":focus-visible");
    if (canHover && !keyboard) return;
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({ top: rect.bottom + 8, left: rect.left + rect.width / 2 });
    setVisible(true);
  };

  const hide = () => setVisible(false);

  return (
    <span
      ref={triggerRef}
      data-cursor-tip={label}
      className={`inline-flex ${className}`}
      onFocus={show}
      onBlur={hide}
      aria-describedby={visible ? tooltipId : undefined}
    >
      {children}

      {visible &&
        typeof document !== "undefined" &&
        createPortal(
          <span
            id={tooltipId}
            role="tooltip"
            className="cursor-tag txt pointer-events-none fixed z-50 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#0445af] px-3 py-1.5 text-sm font-semibold text-white shadow-lg"
            style={{ top: coords.top, left: coords.left }}
          >
            {label}
          </span>,
          document.body,
        )}
    </span>
  );
}
