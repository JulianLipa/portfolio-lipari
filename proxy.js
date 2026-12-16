import { NextResponse } from "next/server";
import {
  defaultLocale,
  hasLocale,
  LOCALE_COOKIE,
  locales,
} from "./app/i18n/config";

// Picks a locale for a request without one: saved cookie, then the browser's
// Accept-Language, then the default.
function getLocale(request) {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (hasLocale(saved)) return saved;
  const accepted = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase());
  return accepted.find(hasLocale) ?? defaultLocale;
}

// The UI kit lives at /ui-kit (no language prefix). It is served from the
// /es/ui-kit route through an internal rewrite, so the address bar keeps /ui-kit.
const KIT = /^\/ui-kit(\/.*)?$/;
const KIT_WITH_LOCALE = /^\/(?:es|en)(\/ui-kit(?:\/.*)?)$/;

export function proxy(request) {
  const { pathname } = request.nextUrl;

  if (KIT.test(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.rewrite(url);
  }
  // One canonical address for the kit.
  const withLocale = pathname.match(KIT_WITH_LOCALE);
  if (withLocale) {
    const url = request.nextUrl.clone();
    url.pathname = withLocale[1];
    return NextResponse.redirect(url, 308);
  }
  const hasPrefix = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasPrefix) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${getLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip API routes, Next internals and any file with an extension (images,
  // sitemap.xml, robots.txt, favicon…).
  matcher: ["/((?!api|_next|apple-icon|.*\\..*).*)"],
};
