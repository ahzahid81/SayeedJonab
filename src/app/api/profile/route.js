import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Biography from "@/models/Profile";
import { sanitizePayload } from "@/lib/payload";

// ==============================
// GET Biography
// ==============================
export async function GET() {
  try {
    await connectDB();

    const biography = await Biography.findOne().lean();

    return NextResponse.json({
      success: true,
      data: biography,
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

// ==============================
// CREATE / UPDATE Biography
// ==============================
export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();
    const payload = sanitizePayload(body);

    const biography = await Biography.findOne();

    if (biography) {
      const updated =
        await Biography.findByIdAndUpdate(
          biography._id,
          { $set: payload },
          {
            new: true,
            runValidators: true,
          }
        );

      return NextResponse.json({
        success: true,
        message: "Biography Updated Successfully",
        data: updated,
      });
    }

    const created = await Biography.create(payload);

    return NextResponse.json({
      success: true,
      message: "Biography Created Successfully",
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