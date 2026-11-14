"use client";

import Image from "next/image";
import { skel, skelVideo } from "../../lib/skel";
import { useRef, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import CloseIcon from "../atoms/CloseIcon";
import ZoomableImage from "./ZoomableImage";

// Horizontal carousel of images that all share one height. Native scroll-snap
// (swipe on touch, arrows on desktop); clicking an image opens it in a
// fullscreen modal with zoom and pan (native <dialog>) where the whole gallery
// can be browsed with arrows, dots or the ← → keys.
const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src);

// Raster images go through next/image (resized AVIF/WebP at the displayed
// height); SVGs and items without known dimensions fall back to a plain <img>.
function GalleryImage({ item }) {
  const className = "block h-auto w-full sm:h-72 sm:w-auto sm:max-w-none";
  if (!item.width || !item.height) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`img-skel ${className}`}
        {...skel}
      />
    );
  }
  const ratio = item.width / item.height;
  return (
    <Image
      src={item.src}
      alt={item.alt}
      width={item.width}
      height={item.height}
      sizes={`(min-width: 640px) ${Math.round(288 * ratio)}px, 100vw`}
      draggable={false}
      className={`img-skel ${className}`}
      {...skel}
    />
  );
}

export default function GalleryCarousel({ items }) {
  const { t } = useLanguage();
  const trackRef = useRef(null);
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(null);
  const current = index === null ? null : items[index];

  const open = (i) => {
    document.body.style.overflow = "hidden";
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const restoreScroll = () => {
    document.body.style.overflow = "";
    setIndex(null);
  };
  const go = (delta) =>
    setIndex((i) =>
      i === null ? i : (i + delta + items.length) % items.length,
    );
  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
    else return;
    e.preventDefault();
  };
  const scrollBy = (dir) => {
    // One image per click: scroll to the next (or previous) item whose left
    // edge is not already aligned with the visible edge of the track.
    const track = trackRef.current;
    if (!track) return;
    const edge = track.getBoundingClientRect().left;
    const offsets = [...track.children].map(
      (li) => li.getBoundingClientRect().left - edge,
    );
    const TOL = 8;
    const delta =
      dir > 0
        ? offsets.find((o) => o > TOL)
        : [...offsets].reverse().find((o) => o < -TOL);
    if (delta === undefined) return;
    track.scrollBy({ left: delta, behavior: "smooth" });
  };

  const arrowClass =
    "hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-(--gris) bg-(--surface) text-(--negro) text-lg leading-none focus-ring sm:flex sm:transition-colors sm:duration-300 sm:hover:border-(--negro)";

  const navClass =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-(--gris) bg-(--surface) text-xl leading-none text-(--negro) focus-ring sm:transition-colors sm:duration-300 sm:hover:border-(--negro)";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="titulo text-lg text-(--gris)">{t.projects.gallery}</h3>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label={t.projects.galleryPrev}
            className={arrowClass}
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label={t.projects.galleryNext}
            className={arrowClass}
          >
            ›
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        className="no-scrollbar flex list-none flex-col gap-4 sm:-mx-1 sm:snap-x sm:snap-mandatory sm:flex-row sm:overflow-x-auto sm:px-1 sm:pb-3"
      >
        {items.map((item, i) => (
          <li key={item.src} className="sm:shrink-0 sm:snap-start">
            <button
              type="button"
              onClick={() => open(i)}
              aria-haspopup="dialog"
              aria-label={t.projects.openImage(item.alt)}
              className="block w-full cursor-zoom-in overflow-hidden rounded-2xl sm:w-auto border border-(--gris) focus-ring focus-ring-inset sm:transition-colors sm:duration-300 sm:hover:border-(--negro)"
            >
              {isVideo(item.src) ? (
                <video
                  src={item.src}
                  aria-label={item.alt}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="img-skel block h-auto w-full sm:h-72 sm:w-auto sm:max-w-none"
                  {...skelVideo}
                />
              ) : (
                <GalleryImage item={item} />
              )}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current?.alt}
        onClose={restoreScroll}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex"
      >
        <div className="m-auto flex h-[94dvh] w-[min(96vw,1400px)] flex-col overflow-hidden rounded-2xl bg-(--surface) text-(--negro)">
          <div className="relative z-10 flex items-center justify-between gap-3 border-b border-(--gris) bg-(--surface) px-4 py-3">
            <h4 className="titulo truncate text-lg">{current?.alt}</h4>
            <div className="flex shrink-0 items-center gap-4">
              <span className="txt text-sm text-(--gris)" aria-live="polite">
                {index === null ? "" : `${index + 1} / ${items.length}`}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label={t.projects.closeDocument}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--gris) transition-colors duration-300 focus-ring sm:hover:border-(--negro)"
              >
                <CloseIcon />
              </button>
            </div>
          </div>
          <div className="relative min-h-0 flex-1 overflow-hidden bg-(--surface-muted)">
            {current && isVideo(current.src) && (
              <video
                key={current.src}
                src={current.src}
                aria-label={current.alt}
                autoPlay
                loop
                muted
                playsInline
                controls
                className="absolute inset-0 h-full w-full object-contain"
              />
            )}
            {current && !isVideo(current.src) && (
              <ZoomableImage
                key={current.src}
                src={current.src}
                alt={current.alt}
              />
            )}
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.projects.galleryPrev}
              className={`${navClass} left-3`}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.projects.galleryNext}
              className={`${navClass} right-3`}
            >
              ›
            </button>
          </div>
          <div className="relative z-10 flex items-center justify-center gap-2 border-t border-(--gris) bg-(--surface) px-4 py-3">
            {items.map((item, i) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={item.alt}
                aria-current={i === index}
                className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full focus-ring"
              >
                <span
                  className={`h-1 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-(--negro)" : "w-3 bg-(--gris)"}`}
                />
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </div>
  );
}
