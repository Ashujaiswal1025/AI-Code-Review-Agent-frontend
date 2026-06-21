import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL ||  "http://127.0.0.1:8000/api/v1";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { repo_url } = body;

    if (!repo_url) {
      return NextResponse.json(
        { error: "repo_url is required" },
        { status: 400 }
      );
    }

    const backendRes = await fetch(`${BACKEND_URL}/ingest`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ repo_url }),
    });

    const data = await backendRes.json();

    return NextResponse.json(data, { status: backendRes.status });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[/api/ingest] proxy error:", message);
    return NextResponse.json(
      { error: "Could not reach the backend. Is it running on port 8000?" },
      { status: 502 }
    );
  }
}