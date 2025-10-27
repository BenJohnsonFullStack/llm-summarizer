import OpenAI from "openai";

let openaiInstance: OpenAI | null = null;

export function getOpenAIClient() {
  if (!openaiInstance) {
    if (!process.env.OPEN_AI_API_KEY) {
      throw new Error("Missing OPENAI_API_KEY in environment variables");
    }

    openaiInstance = new OpenAI({
      apiKey: process.env.OPEN_AI_API_KEY,
    });
  }

  return openaiInstance;
}
