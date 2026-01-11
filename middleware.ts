import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { defaultLocale, locales, type Locale } from "@/lib/i18n";

const PUBLIC_FILE = /\.(.*)$/;
const LOCALE_COOKIE = "NEXT_LOCALE";
const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const EVENT_REDIRECT_URL =
  "https://whatsapp.com/channel/0029Vb774bf9RZAXaDAQ1U1X";

const detectPreferredLocale = (request: NextRequest): Locale => {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  if (cookieLocale && locales.includes(cookieLocale as Locale)) {
    return cookieLocale as Locale;
  }

  const acceptLanguage = request.headers.get("accept-language");
  if (!acceptLanguage) {
    return defaultLocale;
  }

  const preferences = acceptLanguage
    .split(",")
    .map((lang) => lang.split(";")[0]?.trim().toLowerCase());

  if (preferences.some((lang) => lang?.startsWith("ar"))) {
    return "ar";
  }

  return defaultLocale;
};

const redirectWithLocale = (
  request: NextRequest,
  pathname: string,
  locale: Locale,
) => {
  const redirectUrl = new URL(pathname, request.url);
  const response = NextResponse.redirect(redirectUrl);
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: LOCALE_COOKIE_MAX_AGE,
  });
  return response;
};

const normalizePath = (pathname: string) =>
  pathname.length > 1 && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname;

const isEventPath = (pathname: string) => {
  const normalizedPath = normalizePath(pathname);
  return (
    normalizedPath === "/event" ||
    locales.some((locale) => normalizedPath === `/${locale}/event`)
  );
};

export function middleware(request: NextRequest) {
  const requestedPathname = new URL(request.url).pathname;

  if (
    requestedPathname.startsWith("/_next") ||
    requestedPathname.startsWith("/api") ||
    requestedPathname.startsWith("/assets") ||
    PUBLIC_FILE.test(requestedPathname)
  ) {
    return NextResponse.next();
  }

  if (isEventPath(requestedPathname)) {
    return NextResponse.redirect(new URL(EVENT_REDIRECT_URL));
  }

  const pathnameHasLocale = locales.some(
    (locale) =>
      requestedPathname === `/${locale}` ||
      requestedPathname.startsWith(`/${locale}/`),
  );

  if (requestedPathname === "/") {
    const locale = detectPreferredLocale(request);
    return redirectWithLocale(request, `/${locale}`, locale);
  }

  if (!pathnameHasLocale) {
    const locale = detectPreferredLocale(request);
    const path = requestedPathname === "/" ? "" : requestedPathname;
    return redirectWithLocale(request, `/${locale}${path}`, locale);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|.*\\..*).*)"],
};
