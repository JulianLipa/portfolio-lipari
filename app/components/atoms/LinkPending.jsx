"use client";

import { useLinkStatus } from "next/link";
import { useLanguage } from "../../i18n/LanguageContext";

// Put it as a direct child of a <Link>; it renders nothing until the
// navigation is in flight, so it never shifts the layout. If the route is
// already prefetched the navigation is instant and this never shows.
//   default  the link is dimmed (see `a:has(> [data-link-pending])` in
//            globals.css): for small controls such as the header logo.
//   overlay  for cards: a gray veil covers the link, with the spinner centered
//            on the card's 16:9 image (not on the whole card), and it swallows
//            clicks so it can't be triggered twice.
//            The link needs `relative` (and clips with `overflow-hidden`).
// Screen readers hear "Loading…" either way.
export default function LinkPending({ overlay = false }) {
  const { pending } = useLinkStatus();
  const { t } = useLanguage();
  if (!pending) return null;
  if (!overlay)
    return (
      <span data-link-pending="" role="status" className="sr-only">
        {t.home.loadingPage}
      </span>
    );
  return (
    <span
      data-link-pending=""
      data-overlay=""
      role="status"
      onClick={(e) => {
        // Inside the <a>: stop Next's Link from navigating a second time.
        e.preventDefault();
        e.stopPropagation();
      }}
      className="link-overlay"
    >
      {/* Same 16:9 box as the card's image, so the spinner sits on the image. */}
      <span
        aria-hidden="true"
        className="flex aspect-video w-full items-center justify-center"
      >
        <span className="spinner" />
      </span>
      <span className="sr-only">{t.home.loadingPage}</span>
    </span>
  );
}
