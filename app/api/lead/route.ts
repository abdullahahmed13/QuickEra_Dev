import { NextResponse } from "next/server";

/**
 * Placeholder lead endpoint.
 * TODO: integrate with the client's CRM (endpoint, API key, field mapping)
 * and add server-side validation, rate limiting and spam protection.
 */
export async function POST(request: Request) {
  try {
    const payload = await request.json();
    console.info("[lead]", JSON.stringify(payload));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }
}
