"use client";

import Image from "next/image";
import { skel, skelVideo } from "../../lib/skel";
import { useRef, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import VideoPlayer from "./VideoPlayer";
import Lightbox, { isVideo } from "./Lightbox";
import { stepItem, useSnapSettle } from "../../lib/hScroll";

// Items rest at the start of the row; one image per arrow click.
const ROW = { align: "start", axis: "x" };

// Horizontal carousel of images that all share one height. Native scroll-snap
// (swipe or arrows); clicking an image opens it in a
// fullscreen modal with zoom and pan (native <dialog>) where the whole gallery
// can be browsed with arrows, dots or the ← → keys.
// Raster images go through next/image (resized AVIF/WebP at the displayed
// height); SVGs and items without known dimensions fall back to a plain <img>.
const FIT = "max-w-none max-sm:max-w-[calc(100vw-5.5rem)] max-sm:object-contain";

function GalleryImage({ item, height, px, cap }) {
  const className = `block ${height} w-auto ${FIT} ${cap}`;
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
      sizes={`${Math.round(px * ratio)}px`}
      draggable={false}
      className={`img-skel ${className}`}
      {...skel}
    />
  );
}

export default function GalleryCarousel({ items }) {
  const { t } = useLanguage();
  const trackRef = useRef(null);
  useSnapSettle(trackRef, ROW);
  const [index, setIndex] = useState(null);
  // A vertical video needs a taller row to be worth watching.
  const tall = items.some((item) => item.type === "video");
  const height = tall ? "h-96 max-sm:h-80" : "h-72 max-sm:h-52";
  const px = tall ? 384 : 288;
  // Next to the tall video, wide boards are limited in width on desktop.
  const cap = tall ? "sm:max-w-[30rem] sm:bg-white sm:object-contain" : "";
  const open = setIndex;
  const arrowClass =
    "flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-(--gris) bg-(--surface) text-(--negro) text-lg leading-none focus-ring sm:transition-colors sm:duration-300 sm:hover:border-(--negro)";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="titulo text-lg text-(--suave)">{t.projects.gallery}</h3>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => stepItem(trackRef.current, -1, ROW)}
            aria-label={t.projects.galleryPrev}
            data-tip="prev"
            className={arrowClass}
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => stepItem(trackRef.current, 1, ROW)}
            aria-label={t.projects.galleryNext}
            data-tip="next"
            className={arrowClass}
          >
            ›
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        className="gallery-track no-scrollbar flex list-none snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
      >
        {items.map((item, i) => (
          <li key={item.src} className="shrink-0 snap-start">
            {item.type === "video" ? (
              <VideoPlayer item={item} className={`rounded-2xl ${height}`} onExpand={() => open(i)} />
            ) : (
              <button
                type="button"
                onClick={() => open(i)}
                aria-haspopup="dialog"
                data-tip="image"
                aria-label={t.projects.openImage(item.alt)}
                className="block w-full cursor-zoom-in overflow-hidden rounded-2xl max-sm:bg-(--surface-muted) max-sm:p-4 focus-ring focus-ring-inset sm:transition-colors sm:duration-300 sm:hover:border-(--negro)"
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
                    className={`img-skel block ${height} w-auto ${FIT}`}
                    {...skelVideo}
                  />
                ) : (
                  <GalleryImage item={item} height={height} px={px} cap={cap} />
                )}
              </button>
            )}
          </li>
        ))}
      </ul>

      <Lightbox items={items} index={index} setIndex={setIndex} />
    </div>
  );
}
