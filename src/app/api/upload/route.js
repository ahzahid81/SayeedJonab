import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function POST(request) {
    try {
        const formData = await request.formData();

        const file = formData.get("file");

        if (!file) {
            return NextResponse.json(
                {
                    success: false,
                    message: "No file selected.",
                },
                {
                    status: 400,
                }
            );
        }

        const bytes = await file.arrayBuffer();

        const buffer = Buffer.from(bytes);
        const folder =
            formData.get("folder") || "profile";

        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader
                .upload_stream(
                    {
                        folder: `islamic-scholar-cms/${folder}`,
                    },
                    (error, result) => {
                        if (error) reject(error);

                        resolve(result);
                    }
                )
                .end(buffer);
        });

        return NextResponse.json({
            success: true,
            url: result.secure_url,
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