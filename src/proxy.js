import { NextResponse } from "next/server";
import {
  AUTH_COOKIE,
  hashSecret,
  isAuthEnabled,
} from "./lib/auth";

const LOGIN_PATH = "/login";

export async function proxy(request) {
  if (!isAuthEnabled()) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  const token = await hashSecret(
    process.env.ADMIN_PASSWORD
  );

  const cookie = request.cookies.get(AUTH_COOKIE)?.value;

  const isAuthenticated = cookie === token;

  const isApi = pathname.startsWith("/api/");

  if (isAuthenticated) {
    if (pathname === LOGIN_PATH) {
      return NextResponse.redirect(
        new URL("/admin", request.url)
      );
    }

    return NextResponse.next();
  }

  if (pathname === LOGIN_PATH) {
    return NextResponse.next();
  }

  if (isApi) {
    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized. Please sign in.",
      },
      {
        status: 401,
      }
    );
  }

  return NextResponse.redirect(
    new URL(LOGIN_PATH, request.url)
  );
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/login",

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
