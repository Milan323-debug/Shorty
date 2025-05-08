import { inngest } from "@/inngest/client";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const formData = await req.json();

        if (!formData) {
            return NextResponse.json(
                { error: "No form data provided" },
                { status: 400 }
            );
        }

        // Ensure caption data is properly structured
        const { caption, captionJson, ...rest } = formData;
        
        const processedFormData = {
            ...rest,
            captionJson: "[]", // Initialize empty timing data
            caption: caption, // Keep style information separate
            captionStyle: caption // Maintain backward compatibility
        };

        const result = await inngest.send({
            name: "generate-video-data",
            data: {
                formData: processedFormData
            },
        });

        return NextResponse.json({ result });
    } catch (error) {
        console.error("Error in generate-video-data:", error);
        return NextResponse.json(
            { error: "Failed to process video generation request" },
            { status: 500 }
        );
    }
}