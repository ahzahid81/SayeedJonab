import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Content from "@/models/Content";

// ==============================
// GET SINGLE CONTENT
// ==============================

export async function GET(request, { params }) {
  try {
    await connectDB();

    const content = await Content.findById(params.id).lean();

    if (!content) {
      return NextResponse.json(
        {
          success: false,
          message: "Content not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      data: content,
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
// UPDATE CONTENT
// ==============================

export async function PUT(request, { params }) {
  try {
    await connectDB();

    const body = await request.json();

    const content = await Content.findByIdAndUpdate(
      params.id,
      body,
      {
        new: true,
        runValidators: true,
      }
    );

    return NextResponse.json({
      success: true,
      message: "Content updated successfully.",
      data: content,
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
// DELETE CONTENT
// ==============================

export async function DELETE(request, { params }) {
  try {
    await connectDB();

    await Content.findByIdAndDelete(params.id);

    return NextResponse.json({
      success: true,
      message: "Content deleted successfully.",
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