import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Biography from "@/models/Biography";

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

    const biography = await Biography.findOne();

    if (biography) {
      await Biography.findByIdAndUpdate(
        biography._id,
        body,
        {
          new: true,
          runValidators: true,
        }
      );

      return NextResponse.json({
        success: true,
        message: "Biography Updated Successfully",
      });
    }

    await Biography.create(body);

    return NextResponse.json({
      success: true,
      message: "Biography Created Successfully",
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