"use client";

import { useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Hover hints are rendered by <CursorTag> (the blue pill that follows the
// mouse): this wrapper just exposes `label` through `data-cursor-tip`.
// For keyboard focus it shows the same blue pill anchored under the control.
// Touch devices never show it (no pop-ups when tapping).

export default function Tooltip({ label, children, className = "" }) {
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef = useRef(null);
  const tooltipId = useId();

  const show = (e) => {
    const keyboard = e.target.matches?.(":focus-visible");
    // Mouse: the CursorTag handles it. Touch: nothing. Only keyboard focus here.
    if (!keyboard) return;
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
