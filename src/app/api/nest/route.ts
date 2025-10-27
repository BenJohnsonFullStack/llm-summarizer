import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("http://nest-api:3001/");
    const text = await res.text();
    return NextResponse.json({ message: text });
  } catch (err) {
    console.error("Proxy error:", err);
    return NextResponse.json(
      { error: "Failed to reach Nest API" },
      { status: 500 }
    );
  }
}
