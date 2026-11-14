"use client";

import ArrowUpRightIcon from "../atoms/ArrowUpRightIcon";
import { skel } from "../../lib/skel";
import RollText from "../atoms/RollText";
import { BOARD_URL } from "../../lib/pinterest";
import { useLanguage } from "../../i18n/LanguageContext";

const alt = (title) => (title.length > 100 ? `${title.slice(0, 97)}…` : title);

// Masonry of the board's pins. Each image links to its own pin.
export default function PinterestPanel({ pins = [] }) {
  const { t } = useLanguage();
  const p = t.pinterest;

  return (
    <section
      data-cursor="pinterest"
      className="panel flex h-full flex-col sm:h-auto"
      aria-label={p.ariaLabel}
    >
      {/* The scroller sits inside the card's padding (see "Scrollbars" in STYLES.md). */}
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto scroll-thin sm:overflow-visible">
        <h2 className="titulo shrink-0 text-[1.625rem] leading-[1.15] sm:text-3xl">{p.title}</h2>

        {pins.length > 0 && (
          <ul className="columns-2 gap-3 sm:columns-3 lg:columns-4">
            {pins.map((pin) => (
              <li key={pin.href} className="mb-3 break-inside-avoid">
                <a
                  href={pin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.viewPin}: ${alt(pin.title)}`}
                  className="roll-host group relative block overflow-hidden rounded-2xl focus-ring"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pin.src}
                    alt={p.pinAlt(alt(pin.title))}
                    loading="lazy"
                    decoding="async"
                    className="img-skel block h-auto min-h-32 w-full"
                    {...skel}
                  />
                  <span className="absolute inset-0 hidden flex-col items-center justify-center gap-2 bg-black/50 text-white opacity-0 transition-opacity duration-300 group-focus-visible:opacity-100 sm:flex sm:group-hover:opacity-100">
                    <span className="txt whitespace-nowrap text-sm">
                      <RollText text={p.viewPin} />
                    </span>
                    <span className="flex size-8 items-center justify-center rounded-full bg-white text-black">
                      <ArrowUpRightIcon />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}

        <a
          href={BOARD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="roll-host txt cursor-pointer rounded-full border border-(--gris) bg-(--surface) px-4 py-2 transition-colors duration-300 sm:hover:border-(--negro) focus-ring w-fit"
        >
          <RollText text={pins.length > 0 ? p.cta : p.fallback} />
        </a>
      </div>
    </section>
  );
}
