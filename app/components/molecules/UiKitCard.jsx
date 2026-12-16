"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import RollText from "../atoms/RollText";
import CloseIcon from "../atoms/CloseIcon";
import ZoomableImage from "./ZoomableImage";
import { skel } from "../../lib/skel";
import { useLanguage } from "../../i18n/LanguageContext";

// A UI kit component group: preview, title and a "UI Kit" button.
// Two separate actions:
//   - the card itself (image and title) opens the image fullscreen, with zoom
//     and pan (native <dialog>, same pattern as LogoFigure);
//   - only the "UI Kit" button opens the live UI kit section in a new tab.
export default function UiKitCard({ title, image, href, alt }) {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);
  const dialogRef = useRef(null);
  const [opened, setOpened] = useState(false);
  const imageAlt = alt ?? t.projects.uiKitImageAlt(title);

  const open = () => {
    setOpened(true);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <div
      data-tap-host=""
      className="group relative h-full w-full overflow-hidden rounded-2xl border border-(--gris) bg-(--surface) sm:transition-colors sm:duration-300 sm:hover:border-(--negro)"
    >
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label={t.projects.openImage(imageAlt)}
        className="flex h-full w-full cursor-zoom-in flex-col text-left focus-ring focus-ring-inset"
      >
        <span className="relative block aspect-4/3 w-full bg-(--surface-muted)">
          {!failed && (
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 640px) 25vw, 100vw"
              className="img-skel object-cover"
              {...skel}
              onError={() => setFailed(true)}
            />
          )}
        </span>
        {/* The right padding keeps the title clear of the "UI Kit" button. */}
        <span className="flex min-h-10 items-center p-4 pr-32 box-content">
          <span className="titulo text-lg">{title}</span>
        </span>
      </button>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-tap-self=""
        aria-label={t.projects.openUiKitSection(title)}
        className="roll-host txt absolute bottom-4 right-4 inline-flex h-10 items-center justify-center gap-2 rounded-full border border-(--gris) bg-(--surface) px-4 focus-ring sm:transition-colors sm:duration-300 sm:hover:border-(--negro)"
      >
        <RollText text={t.projects.uiKit} />
        <span aria-hidden="true">↗</span>
      </a>

      <dialog
        ref={dialogRef}
        aria-label={imageAlt}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex"
      >
        <div className="m-auto flex h-[94dvh] w-[min(96vw,1400px)] flex-col overflow-hidden rounded-2xl bg-(--surface) text-(--negro)">
          <div className="relative z-10 flex items-center justify-between gap-3 border-b border-(--gris) bg-(--surface) px-4 py-3">
            <h4 className="titulo truncate text-lg">{title}</h4>
            <button
              type="button"
              onClick={close}
              aria-label={t.projects.closeDocument}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--gris) transition-colors duration-300 focus-ring sm:hover:border-(--negro)"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="min-h-0 flex-1 bg-(--surface-muted)">
            {opened && <ZoomableImage src={image} alt={imageAlt} />}
          </div>
        </div>
      </dialog>
    </div>
  );
}
