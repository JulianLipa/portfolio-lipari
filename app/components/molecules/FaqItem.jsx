"use client";

import { useId, useState } from "react";
import Collapse from "../atoms/Collapse";

// One FAQ entry. The whole bordered card is the control: pressing anywhere on
// it gives the tap feedback (data-tap-host, see TapFeedback) and toggles it,
// and the answer's height animates (Collapse) instead of snapping. The button
// inside carries the semantics (aria-expanded / aria-controls) and the focus.
export default function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  const toggle = () => {
    // Selecting text in the answer must not fold it.
    if (window.getSelection()?.toString()) return;
    setOpen((o) => !o);
  };

  return (
    <div
      data-tap-host=""
      onClick={toggle}
      className="cursor-pointer border-b border-(--gris)"
    >
      <button
        type="button"
        id={`${id}-q`}
        aria-expanded={open}
        aria-controls={`${id}-a`}
        className="txt flex w-full cursor-pointer items-center justify-between gap-3 rounded-sm py-3 text-left font-semibold focus-ring sm:hover:text-(--azul)"
      >
        {question}
        <span
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
        >
          +
        </span>
      </button>
      <Collapse open={open}>
        <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`}>
          <p className="txt pb-4">{answer}</p>
        </div>
      </Collapse>
    </div>
  );
}
