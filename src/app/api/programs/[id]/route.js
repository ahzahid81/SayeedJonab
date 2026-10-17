import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Program from "@/models/Program";
import { sanitizePayload } from "@/lib/payload";

// ==============================
// GET SINGLE PROGRAM
// ==============================

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    await connectDB();

    const program = await Program.findById(id).lean();

    if (!program) {
      return NextResponse.json(
        {
          success: false,
          message: "Program not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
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

// ==============================
// UPDATE PROGRAM
// ==============================

export async function PUT(request, { params }) {
  try {
    const { id } = await params;

    await connectDB();

    const body = await request.json();
    const payload = sanitizePayload(body);

    const updatedProgram =
      await Program.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
      });

    if (!updatedProgram) {
      return NextResponse.json(
        {
          success: false,
          message: "Program not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Program updated successfully.",
      data: updatedProgram,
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
// DELETE PROGRAM
// ==============================

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    await connectDB();

    await Program.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Program deleted successfully.",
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
