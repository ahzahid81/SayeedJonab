import { NextResponse } from "next/server";

import {
  AUTH_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  hashSecret,
} from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Admin from "@/models/Admin";

export async function POST(request) {
  try {
    const body = await request.json();

    const submittedEmail = String(body.email || "")
      .trim()
      .toLowerCase();

    const submittedPassword = String(body.password || "");

    if (!submittedEmail || !submittedPassword) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter your email and password.",
        },
        { status: 400 }
      );
    }

    const submittedHash = await hashSecret(submittedPassword);

    const expectedEmail = String(process.env.ADMIN_EMAIL || "")
      .trim()
      .toLowerCase();

    const envPassword = process.env.ADMIN_PASSWORD || "";

    let account = null;

    // 1) The optional environment "master" admin.
    if (envPassword) {
      const envHash = await hashSecret(envPassword);

      const emailMatchesEnv =
        !expectedEmail || submittedEmail === expectedEmail;

      if (emailMatchesEnv && submittedHash === envHash) {
        account = {
          id: "env-admin",
          email: submittedEmail,
          name: "Administrator",
          role: "superadmin",
        };
      }
    }

    // 2) Admin accounts stored in the database.
    if (!account) {
      try {
        await connectDB();

        const dbAdmin = await Admin.findOne({
          email: submittedEmail,
          isActive: true,
        });

        if (dbAdmin && dbAdmin.passwordHash === submittedHash) {
          account = {
            id: dbAdmin._id.toString(),
            email: dbAdmin.email,
            name: dbAdmin.name,
            role: dbAdmin.role || "admin",
          };

          await Admin.findByIdAndUpdate(dbAdmin._id, {
            lastLoginAt: new Date(),
          });
        }
      } catch (error) {
        console.error("Admin login database error:", error);
      }
    }

    if (!account) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password.",
        },
        { status: 401 }
      );
    }

    const token = await createSessionToken({
      sub: account.id,
      email: account.email,
      name: account.name,
      role: account.role,
    });

    const response = NextResponse.json({
      success: true,
      data: {
        name: account.name,
        role: account.role,
      },
    });

    response.cookies.set(AUTH_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}
