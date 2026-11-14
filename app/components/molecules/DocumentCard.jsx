"use client";

import { useRef, useState } from "react";
import { skel } from "../../lib/skel";
import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageContext";
import CloseIcon from "../atoms/CloseIcon";
import ZoomableImage from "./ZoomableImage";

// Vector document (SVG): thumbnail, title and an "SVG" chip. Clicking opens it
// in a fullscreen modal with zoom and pan (native <dialog>: focus trap, Esc and
// top-layer stacking for free). The SVG stays sharp at any zoom.
// The thumbnail fits the frame height; `background` fills the rest of the frame.
export default function DocumentCard({ title, image, alt, background = "#fff" }) {
  const { t } = useLanguage();
  const dialogRef = useRef(null);
  // Set when the modal opens so the zoomable viewer only mounts once needed.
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
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label={t.projects.openDocument(title)}
        className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-(--gris) bg-(--surface) text-left focus-ring sm:transition-colors sm:duration-300 sm:hover:border-(--negro)"
      >
        {/* Documents are drawn on white, so the preview stays white in dark mode. */}
        <div
          className="relative h-48 w-full"
          style={{ backgroundColor: background }}
        >
          <Image
            src={image}
            alt={alt ?? title}
            fill
            sizes="(min-width: 640px) 40vw, 100vw"
            className="img-skel object-contain"
            {...skel}
            unoptimized
          />
        </div>

        <div className="flex items-center justify-between gap-2 p-4">
          <h4 className="titulo text-lg">{title}</h4>
        </div>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={title}
        onClose={restoreScroll}
        // A click on the dialog itself (outside the inner sheet) is a backdrop click.
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex"
      >
        <div className="m-auto flex h-[94dvh] w-[min(96vw,1400px)] flex-col overflow-hidden rounded-2xl bg-(--surface) text-(--negro)">
          <div className="flex items-center justify-between gap-3 border-b border-(--gris) px-4 py-3 relative z-10 bg-(--surface)">
            <div className="flex min-w-0 items-center gap-2">
              <h4 className="titulo truncate text-lg">{title}</h4>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <button
                type="button"
                onClick={close}
                aria-label={t.projects.closeDocument}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-(--gris) transition-colors duration-300 focus-ring sm:hover:border-(--negro)"
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          <div
            className="min-h-0 flex-1"
            style={{ backgroundColor: background }}
          >
            {opened && <ZoomableImage src={image} alt={alt ?? title} />}
          </div>
        </div>
      </dialog>
    </>
  );
}
