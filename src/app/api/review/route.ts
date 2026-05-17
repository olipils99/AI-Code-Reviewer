import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { CLAUDE_MODEL } from "@/lib/config";
import { buildReviewPrompt } from "@/lib/prompt";
import { parseReviewResponse } from "@/lib/parse-review";
import type { CodeReviewResult } from "@/lib/types";

export const runtime = "nodejs";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const code = typeof body.code === "string" ? body.code.trim() : "";
    const language =
      typeof body.language === "string" ? body.language : "javascript";

    if (!code) {
      return NextResponse.json(
        { error: "Code is required." },
        { status: 400 }
      );
    }

    const message = await client.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: buildReviewPrompt(code, language),
        },
      ],
    });

    const block = message.content.find((b) => b.type === "text");
    const text = block?.type === "text" ? block.text : "";

    if (!text) {
      return NextResponse.json(
        { error: "No review was generated." },
        { status: 500 }
      );
    }

    const result: CodeReviewResult = parseReviewResponse(text);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Review error:", error);
    const message =
      error instanceof Error ? error.message : "Code review failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
