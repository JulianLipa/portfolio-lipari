"use client";

import RollText from "../atoms/RollText";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import { getAnchors, getAnchorLabel } from "../../data/proyectos";

// Scroll-spy nav: links scroll to the matching section of the project page.
export default function ProjectNav({ project }) {
  const { t } = useLanguage();
  const anchors = getAnchors(project);
  const [active, setActive] = useState(anchors[0]);
  // Short trailing sections can't reach the spy threshold, so a clicked link wins while its scroll settles.
  const lockUntil = useRef(0);

  useEffect(() => {
    const update = () => {
      if (Date.now() < lockUntil.current) return;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current = anchors[0];
      if (atBottom) {
        current = anchors[anchors.length - 1];
      } else {
        for (const id of anchors) {
          const el = document.getElementById(id);
          if (
            el &&
            el.getBoundingClientRect().top <= window.innerHeight * 0.3
          ) {
            current = id;
          }
        }
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project.slug]);

  if (anchors.length < 2) return null;

  const goTo = (e, id) => {
    e.preventDefault();
    lockUntil.current = Date.now() + 1000;
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav aria-label={t.projects.subnavAriaLabel}>
      <ul className="flex flex-col gap-1">
        {anchors.map((id) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(e) => goTo(e, id)}
              aria-current={id === active ? "true" : undefined}
              className={`roll-host txt block py-1 transition-colors duration-300 ${
                id === active
                  ? "text-(--negro)"
                  : "text-(--suave) sm:hover:text-(--negro)"
              }`}
            >
              <RollText
                text={getAnchorLabel(project, id, {
                  overview: t.projects.description,
                  others: t.projects.otherProjects,
                })}
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
