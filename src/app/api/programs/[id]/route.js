import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Program from "@/models/Program";

// ==============================
// GET SINGLE PROGRAM
// ==============================

export async function GET(request, { params }) {
  try {
    await connectDB();

    const program = await Program.findById(
      params.id
    ).lean();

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
    await connectDB();

    const body = await request.json();

    const updatedProgram =
      await Program.findByIdAndUpdate(
        params.id,
        body,
        {
          new: true,
          runValidators: true,
        }
      );

    return NextResponse.json({
      success: true,
      message:
        "Program updated successfully.",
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
    await connectDB();

    await Program.findByIdAndDelete(params.id);

    return NextResponse.json({
      success: true,
      message:
        "Program deleted successfully.",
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