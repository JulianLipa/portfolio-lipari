"use client";

import VideoPlayer from "./VideoPlayer";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import CloseIcon from "../atoms/CloseIcon";
import ZoomableImage from "./ZoomableImage";

export const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src);

// Full-screen viewer with zoom and pan, browsed with arrows, dots or the ← →
// keys. `items` is [{ src, alt, title? }]; `index` null means closed.
export default function Lightbox({ items, index, setIndex }) {
  const { t } = useLanguage();
  const dialogRef = useRef(null);
  const current = index === null ? null : items[index];
  // The modal's header shows a short `title` (falls back to `alt`), clamped to
  // two lines on phones. If it is cut off it can be tapped to unfold over the
  // image: the header's slot never changes size, so nothing else moves.
  const title = current ? (current.title ?? current.alt) : "";
  const titleRef = useRef(null);
  const [expandedFor, setExpandedFor] = useState(null);
  const [truncated, setTruncated] = useState(false);
  const expanded = expandedFor !== null && expandedFor === index;

  useEffect(() => {
    const el = titleRef.current;
    if (!el || index === null) return;
    const measure = () => {
      // Measured collapsed (line-clamp on); once unfolded keep the last answer.
      if (el.dataset.expanded === "true") return;
      setTruncated(el.scrollHeight > el.clientHeight + 1);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [index, title]);

  const close = () => dialogRef.current?.close();
  const resetIndex = () => setIndex(null);

  // Opens when an index arrives from outside. A layout effect, so the viewer
  // already has its size when the image inside measures itself.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (index !== null && dialog && !dialog.open) dialog.showModal();
  }, [index]);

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
  const navClass =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-(--gris) bg-(--surface) text-xl leading-none text-(--negro) focus-ring sm:transition-colors sm:duration-300 sm:hover:border-(--negro)";

  return (
    <dialog
        ref={dialogRef}
        aria-label={current?.alt}
        onClose={resetIndex}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex"
      >
        <div className="m-auto flex h-[94dvh] w-[min(96vw,1400px)] flex-col overflow-hidden rounded-2xl bg-(--surface) text-(--negro)">
          {/* Fixed slot (2 lines on phones, 1 on desktop); the bar inside it unfolds over the image. */}
          <div className="relative z-20 h-[84px] shrink-0 sm:h-14">
            <div
              className={`absolute inset-x-0 top-0 flex items-start justify-between gap-3 border-b border-(--gris) bg-(--surface) px-4 py-2 ${
                expanded ? "shadow-lg" : ""
              }`}
            >
              <h4 className="titulo min-w-0 flex-1 text-lg">
                <button
                  type="button"
                  onClick={() => truncated && setExpandedFor(expanded ? null : index)}
                  aria-expanded={truncated ? expanded : undefined}
                  className={`block w-full py-[6px] text-left focus-ring ${
                    truncated ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  <span
                    ref={titleRef}
                    data-expanded={expanded}
                    className={expanded ? "block" : "line-clamp-2 sm:line-clamp-1"}
                  >
                    {title}
                  </span>
                </button>
              </h4>
              <div className="flex shrink-0 items-center gap-4">
                <span className="txt text-sm text-(--suave)" aria-live="polite">
                  {index === null ? "" : `${index + 1} / ${items.length}`}
                </span>
                <button
                  type="button"
                  onClick={close}
                  aria-label={t.projects.closeDocument}
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--gris) transition-colors duration-300 focus-ring sm:hover:border-(--negro)"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>
          </div>
          <div className="relative min-h-0 flex-1 overflow-hidden bg-(--surface-muted)">
            {current?.type === "video" && (
              <div className="absolute inset-0 flex justify-center">
                <VideoPlayer key={current.src} item={current} className="h-full" />
              </div>
            )}
            {current && current.type !== "video" && isVideo(current.src) && (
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
          <div className="no-scrollbar relative z-10 flex items-center justify-center-safe gap-2 overflow-x-auto border-t border-(--gris) bg-(--surface) px-4 py-3">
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
  );
}
