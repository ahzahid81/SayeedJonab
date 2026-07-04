import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import WebsiteSettings from "@/models/WebsiteSettings";

// =====================================
// GET WEBSITE SETTINGS
// =====================================

export async function GET() {
  try {
    await connectDB();

    const settings = await WebsiteSettings.findOne().lean();

    return NextResponse.json({
      success: true,
      data: settings,
    });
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

// =====================================
// CREATE / UPDATE WEBSITE SETTINGS
// =====================================

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const settings =
      await WebsiteSettings.findOne();

    if (settings) {
      const updated =
        await WebsiteSettings.findByIdAndUpdate(
          settings._id,
          body,
          {
            new: true,
            runValidators: true,
          }
        );

      return NextResponse.json({
        success: true,
        message:
          "Website settings updated successfully.",
        data: updated,
      });
    }

    const created =
      await WebsiteSettings.create(body);

    return NextResponse.json({
      success: true,
      message:
        "Website settings created successfully.",
      data: created,
    });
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