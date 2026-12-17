"use client";

import { useState } from "react";
import Lightbox from "../molecules/Lightbox";
import { skel } from "../../lib/skel";
import RollText from "../atoms/RollText";
import { BOARD_URL } from "../../lib/pinterest";
import { useLanguage } from "../../i18n/LanguageContext";

const alt = (title) => (title.length > 100 ? `${title.slice(0, 97)}…` : title);

// Masonry of the board's pins. Images open in the site's full-screen viewer.
export default function PinterestPanel({ pins = [] }) {
  const { t } = useLanguage();
  const p = t.pinterest;
  const [index, setIndex] = useState(null);
  const items = pins.map((pin) => ({
    src: pin.src.replace("/474x/", "/736x/"),
    alt: p.pinAlt(alt(pin.title)),
    title: alt(pin.title) || p.title,
  }));

  return (
    <section
      data-cursor="pinterest"
      className="flex flex-col"
      aria-label={p.ariaLabel}
    >
      {/* The scroller sits inside the card's padding (see "Scrollbars" in STYLES.md). */}
      <div className="flex flex-col gap-4">
        <h2 className="titulo shrink-0 text-[1.625rem] leading-[1.15] sm:text-3xl">{p.title}</h2>

        {pins.length > 0 && (
          <ul className="columns-2 gap-3 sm:columns-3 lg:columns-3">
            {pins.map((pin, i) => (
              <li key={pin.href} className="mb-3 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-haspopup="dialog"
                  aria-label={t.projects.openImage(p.pinAlt(alt(pin.title)))}
                  className="block w-full cursor-zoom-in overflow-hidden rounded-2xl focus-ring focus-ring-inset"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pin.src}
                    alt={p.pinAlt(alt(pin.title))}
                    // The first pins download along with the page, without competing with it.
                    loading={i < 9 ? "eager" : "lazy"}
                    fetchPriority="low"
                    decoding="async"
                    className="img-skel pin-img block h-auto w-full"
                    {...skel}
                  />
                </button>
              </li>
            ))}
          </ul>
        )}

        <a
          href={BOARD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill roll-host txt focus-ring w-fit max-sm:w-full"
        >
          <RollText text={pins.length > 0 ? p.cta : p.fallback} />
        </a>
      </div>
      <Lightbox items={items} index={index} setIndex={setIndex} />
    </section>
  );
}
