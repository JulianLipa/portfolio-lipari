"use client";

import { useRef } from "react";
import { stepItem, useScrollEdges, useSnapSettle } from "../../lib/hScroll";
import RollText from "../atoms/RollText";
import { SPOTIFY_URL } from "../../lib/socials";
import CarouselArrows from "../molecules/CarouselArrows";
import { ARTISTS } from "../../data/artistas";
import { useLanguage } from "../../i18n/LanguageContext";

const ROW = { align: "start", axis: "x" };

// Horizontal carousel of Spotify artist embeds (the tall player: top tracks
// list). Native scroll-snap on touch; arrows on desktop.
export default function SpotifyPanel() {
  const { t } = useLanguage();
  const s = t.about.spotify;
  const trackRef = useRef(null);
  const { canPrev, canNext } = useScrollEdges(trackRef, ROW);
  useSnapSettle(trackRef, ROW);
  const step = (dir) => stepItem(trackRef.current, dir, ROW);

  return (
    <section
      data-cursor="spotify"
      className="flex flex-col"
      aria-label={s.ariaLabel}
    >
      {/* The scroller sits inside the card's padding (see "Scrollbars" in STYLES.md). */}
      <div className="flex flex-col gap-4">
        <div className="flex shrink-0 items-start justify-between gap-4">
          <div>
            <h2 className="titulo text-[1.625rem] leading-[1.15] sm:text-3xl">{s.title}</h2>
            <p className="txt mt-2 text-(--suave)">{s.lead}</p>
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
          className="no-scrollbar flex list-none snap-x snap-mandatory gap-4 overflow-x-auto"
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
        {SPOTIFY_URL && (
          <a href={SPOTIFY_URL} target="_blank" rel="noopener noreferrer" className="btn-pill roll-host txt focus-ring w-fit max-sm:w-full">
            <RollText text={s.follow} />
          </a>
        )}
      </div>
    </section>
  );
}
