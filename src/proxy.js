import { NextResponse } from "next/server";

import { AUTH_COOKIE, verifySessionToken } from "./lib/auth";

const LOGIN_PATH = "/login";

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  const cookie = request.cookies.get(AUTH_COOKIE)?.value;

  const session = await verifySessionToken(cookie);

  if (session) {
    if (pathname === LOGIN_PATH) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }

    return NextResponse.next();
  }

  // Allow the login page itself through.
  if (pathname === LOGIN_PATH) {
    return NextResponse.next();
  }

  // Unauthenticated API requests get a JSON 401.
  if (pathname.startsWith("/api/")) {
    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized. Please sign in.",
      },
      { status: 401 }
    );
  }

  return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/login",

    "/api/admins",
    "/api/admins/:path*",

    "/api/content",
    "/api/content/:path*",

    "/api/programs",
    "/api/programs/:path*",

    "/api/profile",
    "/api/profile/:path*",

    "/api/website-settings",
    "/api/website-settings/:path*",

    "/api/upload",
    "/api/upload/:path*",
  ],
};
