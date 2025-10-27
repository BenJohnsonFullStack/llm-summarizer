// app/api/summarize/route.ts
import { NextResponse } from "next/server";
import { getOpenAIClient } from "@/lib/OpenAIClient";

export async function POST(req: Request) {
  try {
    // Hardcoded input text for now
    const text =
      "In the year 2025, TikTok officially replaced “reading the news” as humanity’s main source of information. Scientists warned that average attention spans had dropped to roughly the length of a cappuccino foam bubble, but nobody finished reading that report because the TikTok algorithm immediately showed them a guy teaching his cat to skateboard. Governments attempted to issue public service announcements, but those only went viral when remixed with auto-tuned sound effects and a dance challenge called “#StayInformedShuffle.” Historians now refer to this period as The Scrollening—an era where everyone knew 1,000 random facts but couldn’t explain a single one.";

    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { error: "Missing or invalid 'text' field" },
        { status: 400 }
      );
    }

    const openai = getOpenAIClient();

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a text analysis assistant. Summarize the given text, count its words, and provide a confidence level (0–10) based on clarity and completeness of your summary.",
        },
        {
          role: "user",
          content: text,
        },
      ],
      tools: [
        {
          type: "function",
          function: {
            name: "summarizeText",
            description:
              "Summarize text, count words, and assess confidence level.",
            parameters: {
              type: "object",
              properties: {
                summary: { type: "string" },
                wordCount: { type: "number" },
                confidence: { type: "number", minimum: 0, maximum: 10 },
              },
              required: ["summary", "wordCount", "confidence"],
            },
          },
        },
      ],
      tool_choice: "auto",
    });

    // --- Safely access the tool call ---
    const toolCall = response.choices[0].message?.tool_calls?.[0];

    if (!toolCall || toolCall.type !== "function") {
      throw new Error("No function tool call returned from model");
    }

    // Parse and validate structured output
    const args = JSON.parse(toolCall.function.arguments);

    return NextResponse.json(args);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
