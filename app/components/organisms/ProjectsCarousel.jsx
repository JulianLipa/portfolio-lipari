"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ProjectCard from "../molecules/ProjectCard";
import CarouselArrows from "../molecules/CarouselArrows";
import FilterChip from "../atoms/FilterChip";
import TransitionText from "../atoms/TransitionText";
import { useLanguage } from "../../i18n/LanguageContext";

const ALL_KEY = "__all__";

const nearestChildIndex = (el) => {
  const children = Array.from(el.children);
  const containerLeft = el.getBoundingClientRect().left;
  return children.reduce((closest, child, i) => {
    const childLeft = Math.abs(
      child.getBoundingClientRect().left - containerLeft,
    );
    const closestLeft = Math.abs(
      children[closest].getBoundingClientRect().left - containerLeft,
    );
    return childLeft < closestLeft ? i : closest;
  }, 0);
};

const scrollChildIntoView = (el, index) => {
  const children = Array.from(el.children);
  const clamped = Math.max(0, Math.min(index, children.length - 1));
  const child = children[clamped];
  if (!child) return;
  const target =
    child.getBoundingClientRect().left -
    el.getBoundingClientRect().left +
    el.scrollLeft;
  el.scrollTo({ left: Math.round(target), behavior: "smooth" });
};

const proyectos = [
  {
    title: "Cineclub Butaca",
    tags: ["UX/UI", "Branding", "Website Developing", "SEO", "Prototipado"],
    image: "/butaca-hero.png",
  },
  {
    title: "Barrial",
    tags: [
      "UX/UI",
      "Branding",
      "Business Pitch",
      "Motion Design",
      "Video presentation",
    ],
    image: "/barrial-hero.png",
  },
];

export default function ProjectsCarousel() {
  const { t } = useLanguage();
  const scrollRef = useRef(null);
  const chipsRef = useRef(null);
  const chipsDragState = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeTags, setActiveTags] = useState([]);
  const [canScrollChipsLeft, setCanScrollChipsLeft] = useState(false);
  const [canScrollChipsRight, setCanScrollChipsRight] = useState(false);
  const [isChipsDragging, setIsChipsDragging] = useState(false);

  const tags = useMemo(
    () => [ALL_KEY, ...new Set(proyectos.flatMap((p) => p.tags))],
    [],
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
    [activeTags],
  );

  const handleTagClick = (tag) => {
    setActiveTags((prev) => {
      if (tag === ALL_KEY) return [];
      return prev.includes(tag)
        ? prev.filter((t) => t !== tag)
        : [...prev, tag];
    });
    const el = scrollRef.current;
    if (el) el.scrollTo({ left: 0 });
    setTimeout(updateScrollState, 0);
  };

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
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
    <section className="panel" aria-labelledby="proyectos-heading">
      <div className="flex items-center justify-between mb-4">
        <TransitionText
          as="h2"
          id="proyectos-heading"
          className="titulo text-3xl"
          text={t.projects.heading}
          charDelay={30}
        />

        <CarouselArrows
          onPrev={() => scrollByCard(-1)}
          onNext={() => scrollByCard(1)}
          canPrev={canScrollLeft}
          canNext={canScrollRight}
          prevLabel={t.projects.prevProject}
          nextLabel={t.projects.nextProject}
        />
      </div>

      <div className="relative mb-4">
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
          className={`flex overflow-x-auto select-none py-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:none] ${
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
          className={`pointer-events-none absolute inset-y-0 left-0 w-10 backdrop-blur-sm bg-gradient-to-r from-white/80 to-transparent transition-opacity duration-300 ease-out [mask-image:linear-gradient(to_right,black,transparent)] ${
            canScrollChipsLeft ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-y-0 right-0 w-10 backdrop-blur-sm bg-gradient-to-l from-white/80 to-transparent transition-opacity duration-300 ease-out [mask-image:linear-gradient(to_left,black,transparent)] ${
            canScrollChipsRight ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      <ul
        ref={scrollRef}
        onScroll={updateScrollState}
        aria-label={t.projects.listAriaLabel}
        className="flex list-none gap-4 overflow-x-auto scroll-smooth snap-x rounded-t-2xl snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:none]"
      >
        {filteredProyectos.map((p, index) => (
          <li key={index} className="snap-start shrink-0 w-[80%] sm:w-[60%]">
            <ProjectCard {...p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
