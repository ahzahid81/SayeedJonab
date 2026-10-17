import { NextResponse } from "next/server";
import {
  AUTH_COOKIE,
  hashSecret,
  isAuthEnabled,
} from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Admin from "@/models/Admin";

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

    const submittedEmail = String(
      body.email || ""
    )
      .trim()
      .toLowerCase();

    const expectedEmail = String(
      process.env.ADMIN_EMAIL || ""
    )
      .trim()
      .toLowerCase();

    const expected = await hashSecret(
      process.env.ADMIN_PASSWORD
    );

    const submittedHash = await hashSecret(
      submitted
    );

    const emailMatchesEnv =
      !expectedEmail || submittedEmail === expectedEmail;

    let isValid = false;

    if (
      emailMatchesEnv &&
      submittedHash === expected
    ) {
      isValid = true;
    }

    if (!isValid) {
      try {
        await connectDB();
        const dbAdmin = await Admin.findOne({
          email: submittedEmail,
          isActive: true,
        });

        if (dbAdmin && dbAdmin.passwordHash === submittedHash) {
          isValid = true;
          await Admin.findByIdAndUpdate(dbAdmin._id, {
            lastLoginAt: new Date(),
          });
        }
      } catch (err) {
        // Ignore DB check errors
      }
    }

    if (!isValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password.",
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
