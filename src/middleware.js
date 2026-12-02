import { NextResponse } from "next/server";

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const hasLocale = /^\/(en|fr)(\/|$)/.test(pathname);

  if (hasLocale) return NextResponse.next();

  const localizedUrl = request.nextUrl.clone();
  localizedUrl.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
  return NextResponse.redirect(localizedUrl);
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};
