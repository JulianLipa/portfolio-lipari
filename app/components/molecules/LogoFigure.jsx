"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageContext";
import CloseIcon from "../atoms/CloseIcon";
import ZoomableImage from "./ZoomableImage";

// Logo on a fixed cream tile with a caption; clicking opens it fullscreen with
// zoom and pan (native <dialog>, same pattern as DocumentCard).
export default function LogoFigure({
  src,
  alt,
  caption,
  width,
  height,
  large = false,
  maxWidth,
  background = "#fff8f2",
}) {
  const { t } = useLanguage();
  const dialogRef = useRef(null);
  const [opened, setOpened] = useState(false);

  const open = () => {
    document.body.style.overflow = "hidden";
    setOpened(true);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const restoreScroll = () => {
    document.body.style.overflow = "";
  };

  return (
    <figure className="flex h-full flex-col gap-2" style={{ maxWidth }}>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label={t.projects.openImage(alt)}
        className={`flex w-full cursor-zoom-in ${large ? "overflow-hidden" : "h-32 p-4"} items-center justify-center rounded-2xl border border-(--gris) focus-ring sm:transition-colors sm:duration-300 sm:hover:border-(--negro)`}
        style={{ backgroundColor: background }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={
            large ? "h-auto w-full" : "h-auto max-h-full w-auto max-w-full"
          }
          unoptimized
        />
      </button>
      <figcaption className="txt text-[.85em] text-(--gris)">
        {caption}
      </figcaption>

      <dialog
        ref={dialogRef}
        aria-label={alt}
        onClose={restoreScroll}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex"
      >
        <div className="m-auto flex h-[94dvh] w-[min(96vw,1400px)] flex-col overflow-hidden rounded-2xl bg-(--surface) text-(--negro)">
          <div className="relative z-10 flex items-center justify-between gap-3 border-b border-(--gris) bg-(--surface) px-4 py-3">
            <h4 className="titulo truncate text-lg">{alt}</h4>
            <div className="flex shrink-0 items-center gap-4">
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
          <div
            className="min-h-0 flex-1"
            style={{ backgroundColor: background }}
          >
            {opened && <ZoomableImage src={src} alt={alt} />}
          </div>
        </div>
      </dialog>
    </figure>
  );
}
