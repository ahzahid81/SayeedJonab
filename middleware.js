import { NextResponse } from "next/server";
import {
  AUTH_COOKIE,
  hashSecret,
  isAuthEnabled,
} from "./src/lib/auth";

const LOGIN_PATH = "/login";

export async function middleware(request) {
  if (!isAuthEnabled()) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  const token = await hashSecret(
    process.env.ADMIN_PASSWORD
  );

  const cookie = request.cookies.get(AUTH_COOKIE)?.value;

  const isAuthenticated = cookie === token;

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

  return NextResponse.redirect(
    new URL(LOGIN_PATH, request.url)
  );
}

export const config = {
  matcher: ["/admin/:path*", "/login"],
};
