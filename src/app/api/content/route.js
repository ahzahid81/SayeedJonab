import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Content from "@/models/Content";
import {
  cleanTags,
  sanitizePayload,
} from "@/lib/payload";

// ==============================
// GET ALL CONTENT
// ==============================

export async function GET() {
  try {
    await connectDB();

    const contents = await Content.find()
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      data: contents,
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
// CREATE CONTENT
// ==============================

export async function POST(request) {
  try {

    await connectDB();

    const body = await request.json();
    const payload = sanitizePayload(body);

    payload.tags = cleanTags(payload.tags);

    const content = await Content.create(payload);

    return NextResponse.json({
      success: true,
      message: "Content created successfully.",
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