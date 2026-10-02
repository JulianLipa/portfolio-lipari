"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ProjectCardItem } from "../molecules/ProjectCard";
import CarouselArrows from "../molecules/CarouselArrows";
import FilterChip from "../atoms/FilterChip";
import TransitionText from "../atoms/TransitionText";
import { useLanguage } from "../../i18n/LanguageContext";
import { getProyectos } from "../../data/proyectos";

const ALL_KEY = "__all__";

const nearestChildIndex = (el) => {
  const children = Array.from(el.children);
  const rect = el.getBoundingClientRect();
  return children.reduce((closest, child, i) => {
    const c = child.getBoundingClientRect();
    const dist = Math.abs(c.left - rect.left) + Math.abs(c.top - rect.top);
    const cc = children[closest].getBoundingClientRect();
    const closestDist =
      Math.abs(cc.left - rect.left) + Math.abs(cc.top - rect.top);
    return dist < closestDist ? i : closest;
  }, 0);
};

const scrollChildIntoView = (el, index) => {
  const children = Array.from(el.children);
  const clamped = Math.max(0, Math.min(index, children.length - 1));
  const child = children[clamped];
  if (!child) return;
  const elRect = el.getBoundingClientRect();
  const childRect = child.getBoundingClientRect();
  const targetLeft = childRect.left - elRect.left + el.scrollLeft;
  const targetTop = childRect.top - elRect.top + el.scrollTop;
  el.scrollTo({
    left: Math.round(targetLeft),
    top: Math.round(targetTop),
    behavior: "smooth",
  });
};

export default function ProjectsCarousel() {
  const { t, lang } = useLanguage();
  const proyectos = getProyectos(lang);
  const scrollRef = useRef(null);
  const chipsRef = useRef(null);
  const chipsDragState = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeTags, setActiveTags] = useState([]);
  const [canScrollChipsLeft, setCanScrollChipsLeft] = useState(false);
  const [canScrollChipsRight, setCanScrollChipsRight] = useState(false);
  const [isChipsDragging, setIsChipsDragging] = useState(false);

  const tags = useMemo(
    () => [ALL_KEY, ...new Set(proyectos.flatMap((p) => p.tags))],
    [proyectos],
  );

  const isTagActive = (tag) =>
    tag === ALL_KEY ? activeTags.length === 0 : activeTags.includes(tag);

  const filteredProyectos = useMemo(
    () =>
      activeTags.length === 0
        ? proyectos
        : proyectos.filter((p) =>
            p.tags.some((tag) => activeTags.includes(tag)),
          ),
    [activeTags, proyectos],
  );

  const handleTagClick = (tag) => {
    setActiveTags((prev) => {
      if (tag === ALL_KEY) return [];
      return prev.includes(tag)
        ? prev.filter((t) => t !== tag)
        : [...prev, tag];
    });
    const el = scrollRef.current;
    if (el) el.scrollTo({ left: 0, top: 0 });
    setTimeout(updateScrollState, 0);
  };

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el || !el.children.length) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    setActiveProjectIndex(nearestChildIndex(el));
  };

  const updateChipsScrollState = () => {
    const el = chipsRef.current;
    if (!el) return;
    setCanScrollChipsLeft(el.scrollLeft > 0);
    setCanScrollChipsRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  useEffect(() => {
    updateChipsScrollState();
    window.addEventListener("resize", updateChipsScrollState);
    return () => window.removeEventListener("resize", updateChipsScrollState);
  }, [tags]);

  useEffect(() => {
    updateScrollState();
  }, [filteredProyectos]);

  const scrollByCard = (direction) => {
    const el = scrollRef.current;
    if (!el || !el.children.length) return;
    scrollChildIntoView(el, nearestChildIndex(el) + direction);
    setTimeout(updateScrollState, 300);
  };

  const goToProject = (index) => {
    const el = scrollRef.current;
    if (!el) return;
    scrollChildIntoView(el, index);
    setTimeout(updateScrollState, 300);
  };

  const DRAG_THRESHOLD = 4;

  const handleChipsPointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = chipsRef.current;
    if (!el) return;
    chipsDragState.current = {
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      pointerId: e.pointerId,
      dragging: false,
    };
  };

  const handleChipsPointerMove = (e) => {
    const el = chipsRef.current;
    const state = chipsDragState.current;
    if (!el || !state) return;
    const dx = e.clientX - state.startX;

    if (!state.dragging) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      state.dragging = true;
      setIsChipsDragging(true);
      el.setPointerCapture(state.pointerId);
    }

    el.scrollLeft = state.startScrollLeft - dx;
    updateChipsScrollState();
  };

  const endChipsDrag = () => {
    const el = chipsRef.current;
    const state = chipsDragState.current;
    if (!state) return;
    chipsDragState.current = null;
    if (state.dragging) {
      setIsChipsDragging(false);
      if (el) {
        try {
          el.releasePointerCapture(state.pointerId);
        } catch {
          // ignore
        }
      }
    }
  };

  return (
    <section
      data-cursor="projects"
      className="panel h-full sm:h-auto flex flex-col"
      aria-labelledby="proyectos-heading"
    >
      <div className="flex items-center justify-between mb-4 shrink-0">
        <TransitionText
          as="h2"
          id="proyectos-heading"
          className="titulo text-3xl"
          text={t.projects.heading}
          charDelay={30}
        />

        <div className="hidden sm:block">
          <CarouselArrows
            onPrev={() => scrollByCard(-1)}
            onNext={() => scrollByCard(1)}
            canPrev={canScrollLeft}
            canNext={canScrollRight}
            prevLabel={t.projects.prevProject}
            nextLabel={t.projects.nextProject}
          />
        </div>
      </div>

      <div className="relative mb-4 shrink-0">
        <div
          ref={chipsRef}
          onScroll={updateChipsScrollState}
          onPointerDown={handleChipsPointerDown}
          onPointerMove={handleChipsPointerMove}
          onPointerUp={endChipsDrag}
          onPointerCancel={endChipsDrag}
          onDragStart={(e) => e.preventDefault()}
          role="group"
          aria-label={t.projects.filterGroupAriaLabel}
          className={`flex overflow-x-auto select-none py-2 no-scrollbar ${
            isChipsDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {tags.map((tag, index) => {
            const active = isTagActive(tag);
            const prevTag = tags[index - 1];
            const nextTag = tags[index + 1];
            const joinLeft = index > 1 && active && isTagActive(prevTag);
            const joinRight =
              index > 0 &&
              index < tags.length - 1 &&
              active &&
              isTagActive(nextTag);

            const displayLabel =
              tag === ALL_KEY ? t.projects.all : (t.tags[tag] ?? tag);

            return (
              <FilterChip
                key={tag}
                label={displayLabel}
                active={active}
                onClick={() => handleTagClick(tag)}
                joinLeft={joinLeft}
                joinRight={joinRight}
              />
            );
          })}
        </div>

        <div
          aria-hidden
          className={`pointer-events-none absolute inset-y-0 left-0 w-10 backdrop-blur-sm bg-gradient-to-r from-[color-mix(in_srgb,var(--surface)_80%,transparent)] to-transparent transition-opacity duration-300 ease-out [mask-image:linear-gradient(to_right,black,transparent)] ${
            canScrollChipsLeft ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-y-0 right-0 w-10 backdrop-blur-sm bg-gradient-to-l from-[color-mix(in_srgb,var(--surface)_80%,transparent)] to-transparent transition-opacity duration-300 ease-out [mask-image:linear-gradient(to_left,black,transparent)] ${
            canScrollChipsRight ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      <div className="flex gap-3 flex-1 min-h-0">
        <div
          role="tablist"
          aria-label={t.projects.carouselAriaLabel}
          className="flex sm:hidden flex-col justify-center items-center gap-2 shrink-0"
        >
          {filteredProyectos.map((p, i) => (
            <button
              key={p.title}
              type="button"
              role="tab"
              aria-selected={activeProjectIndex === i}
              aria-label={t.projects.goToProject(p.title)}
              onClick={() => goToProject(i)}
              className={`w-1 rounded-full transition-all duration-300 ${
                activeProjectIndex === i
                  ? "h-6 bg-(--negro)"
                  : "h-3 bg-(--gris)"
              }`}
            />
          ))}
        </div>

        <ul
          ref={scrollRef}
          onScroll={updateScrollState}
          aria-label={t.projects.listAriaLabel}
          className="flex flex-col sm:flex-row list-none gap-4 flex-1 min-h-0 overflow-y-auto no-scrollbar sm:h-auto sm:overflow-x-auto sm:overflow-y-visible scroll-smooth snap-y sm:snap-x snap-mandatory rounded-t-2xl"
        >
          {filteredProyectos.map((p) => (
            <ProjectCardItem key={p.slug} {...p} />
          ))}
        </ul>
      </div>
    </section>
  );
}
