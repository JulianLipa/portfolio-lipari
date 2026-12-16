"use client";

import { animateScroll } from "../../lib/animateScroll";

// 📦, which unfolds its label on hover or focus (always open on touch).
export default function ProjectsButton({ label }) {
  const go = (e) => {
    const target = document.getElementById("proyectos");
    if (!target) return;
    e.preventDefault();
    const root = document.scrollingElement;
    animateScroll(
      window,
      Math.min(root.scrollTop + target.getBoundingClientRect().top - 32, root.scrollHeight - root.clientHeight),
      { axis: "y" },
    );
  };

  return (
    <a href="#proyectos" onClick={go} aria-label={label} data-tip="projects" className="btn-box btn-pill txt focus-ring max-sm:w-full">
      <span aria-hidden="true">📦</span>
      <span aria-hidden="true" className="btn-box-label">
        <span>
          <span className="btn-box-text">{label}</span>
        </span>
      </span>
    </a>
  );
}
