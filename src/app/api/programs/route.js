import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Program from "@/models/Program";
import { sanitizePayload } from "@/lib/payload";

// ==========================
// GET ALL PROGRAMS
// ==========================

export async function GET() {
  try {
    await connectDB();

    const programs = await Program.find()
      .sort({
        programDate: -1,
      })
      .lean();

    return NextResponse.json({
      success: true,
      data: programs,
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

// ==========================
// CREATE PROGRAM
// ==========================

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const program = await Program.create(
      sanitizePayload(body)
    );

    return NextResponse.json({
      success: true,
      message:
        "Program created successfully.",
      data: program,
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