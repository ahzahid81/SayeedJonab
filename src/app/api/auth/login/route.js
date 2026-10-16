import { NextResponse } from "next/server";
import {
  AUTH_COOKIE,
  hashSecret,
  isAuthEnabled,
} from "@/lib/auth";

export async function POST(request) {
  try {
    if (!isAuthEnabled()) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Admin authentication is not enabled on this deployment.",
        },
        {
          status: 403,
        }
      );
    }

    const body = await request.json();

    const submitted = String(
      body.password || ""
    );

    const expected = await hashSecret(
      process.env.ADMIN_PASSWORD
    );

    const submittedHash = await hashSecret(
      submitted
    );

    if (submittedHash !== expected) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid password.",
        },
        {
          status: 401,
        }
      );
    }

    const response = NextResponse.json({
      success: true,
    });

    response.cookies.set(AUTH_COOKIE, expected, {
      httpOnly: true,
      sameSite: "lax",
      secure:
        process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}
