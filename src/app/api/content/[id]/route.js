import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Content from "@/models/Content";
import {
  cleanTags,
  sanitizePayload,
} from "@/lib/payload";

// ==============================
// GET SINGLE CONTENT
// ==============================

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    await connectDB();

    const content = await Content.findById(id).lean();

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
    const { id } = await params;

    await connectDB();

    const body = await request.json();
    const payload = sanitizePayload(body);

    if ("tags" in payload) {
      payload.tags = cleanTags(payload.tags);
    }

    const content = await Content.findByIdAndUpdate(
      id,
      payload,
      {
        new: true,
        runValidators: true,
      }
    );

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
    const { id } = await params;

    await connectDB();

    await Content.findByIdAndDelete(id);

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
