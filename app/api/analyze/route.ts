import { NextRequest, NextResponse } from "next/server";
import { analyzeImageWithGroqVision } from "@/lib/vision";
import { enrichWithGroqAgent } from "@/lib/groqAgent";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    // Validate file type
    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "File must be an image" }, { status: 400 });
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "Image must be under 10MB" }, { status: 400 });
    }

    // Convert to base64
    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    // Step 1: Gemini Vision analysis
    console.log("Analyzing image with Groq Vision...");
    const geminiResult = await analyzeImageWithGroqVision(base64, file.type);

    // Step 2: Groq agent enrichment with Tavily search
    console.log("Enriching with Groq agent + Tavily search...");
    const groqResult = await enrichWithGroqAgent(geminiResult);

    // Combine results
    const finalReport = {
      ...geminiResult,
      ...groqResult,
      analyzed_at: new Date().toISOString(),
    };

    return NextResponse.json({ success: true, report: finalReport });
  } catch (error) {
    console.error("Analysis error:", error);
    const message = error instanceof Error ? error.message : "Analysis failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
};