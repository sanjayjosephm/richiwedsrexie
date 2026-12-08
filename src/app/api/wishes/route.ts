import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  // honeypot: real people never fill this hidden field
  if (body.website) return NextResponse.json({ ok: true });

  const name = String(body.name ?? "").trim();
  const message = String(body.message ?? "").trim();
  if (name.length < 2 || name.length > 60) return NextResponse.json({ error: "Please add your name." }, { status: 400 });
  if (message.length < 2 || message.length > 400) return NextResponse.json({ error: "Your wish should be under 400 characters." }, { status: 400 });

  const { error } = await db().rpc("submit_wish", { p_name: name, p_message: message });
  if (error) {
    console.error("wish failed", error.message);
    return NextResponse.json({ error: "We couldn't send your wish. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
