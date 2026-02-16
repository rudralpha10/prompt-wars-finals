import { NextRequest, NextResponse } from "next/server";
import { generateAdaptiveResponse } from "@/lib/gemini";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { gameType, performanceMetrics } = body;

        // Validate request body
        if (!gameType || !performanceMetrics) {
            return NextResponse.json(
                { error: "Invalid input. 'gameType' and 'performanceMetrics' are required." },
                { status: 400 }
            );
        }

        // Call Gemini integration
        const response = await generateAdaptiveResponse({
            gameType,
            performanceMetrics,
        });

        return NextResponse.json(response, { status: 200 });
    } catch {
        // Secure error handling - do not expose internal error details
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
