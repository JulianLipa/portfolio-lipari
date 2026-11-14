"use client";

import { useEffect, useRef, useState } from "react";
import CarouselArrows from "../molecules/CarouselArrows";
import { ARTISTS } from "../../data/artistas";
import { useLanguage } from "../../i18n/LanguageContext";

// Horizontal carousel of Spotify artist embeds (the tall player: top tracks
// list). Native scroll-snap on touch; arrows on desktop.
export default function SpotifyPanel() {
  const { t } = useLanguage();
  const s = t.about.spotify;
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 0);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const step = (dir) => {
    const el = trackRef.current;
    const card = el.firstElementChild;
    el.scrollBy({
      left: dir * (card.offsetWidth + 12),
      behavior: "smooth",
    });
  };

  return (
    <section
      data-cursor="spotify"
      className="panel flex h-full flex-col sm:h-auto"
      aria-label={s.ariaLabel}
    >
      {/* The scroller sits inside the card's padding (see "Scrollbars" in STYLES.md). */}
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto scroll-thin sm:overflow-visible">
        <div className="flex shrink-0 items-start justify-between gap-4">
          <div>
            <h2 className="titulo text-[1.625rem] leading-[1.15] sm:text-3xl">{s.title}</h2>
            <p className="txt mt-2 text-(--gris)">{s.lead}</p>
          </div>
          <div className="hidden sm:block">
            <CarouselArrows
              onPrev={() => step(-1)}
              onNext={() => step(1)}
              canPrev={canPrev}
              canNext={canNext}
              prevLabel={s.prev}
              nextLabel={s.next}
            />
          </div>
        </div>

        <ul
          ref={trackRef}
          onScroll={update}
          className="no-scrollbar flex list-none snap-x snap-mandatory gap-3 overflow-x-auto"
        >
          {ARTISTS.map((a) => (
            <li key={a.id} className="w-[min(18.5rem,80%)] shrink-0 snap-start">
              <iframe
                title={a.name}
                src={`https://open.spotify.com/embed/artist/${a.id}?utm_source=generator`}
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                className="block h-[352px] w-full rounded-xl border-0"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
