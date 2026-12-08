import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";
import { events } from "@/lib/wedding";

const STATUSES = new Set(["yes", "no", "maybe"]);
const SLUGS = new Set(events.map((e) => e.slug));

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const fullName = String(body.fullName ?? "").trim();
  const phone = String(body.phone ?? "").replace(/[^0-9]/g, "");
  const partySize = Number(body.partySize);
  const message = String(body.message ?? "").trim().slice(0, 500);
  const responses = Array.isArray(body.responses) ? body.responses : [];
  const clean = responses
    .map((r) => ({ event: String(r?.event ?? ""), status: String(r?.status ?? "") }))
    .filter((r) => SLUGS.has(r.event as never) && STATUSES.has(r.status));

  if (fullName.length < 2 || fullName.length > 80) return bad("Please enter your full name.");
  if (phone.length < 10 || phone.length > 15) return bad("Please enter a valid mobile number.");
  if (!Number.isInteger(partySize) || partySize < 1 || partySize > 20) return bad("Number of guests should be between 1 and 20.");
  if (clean.length !== SLUGS.size) return bad("Please choose a reply for each celebration.");

  const { data, error } = await db().rpc("submit_rsvp", {
    p_full_name: fullName,
    p_phone: phone,
    p_party_size: partySize,
    p_message: message,
    p_responses: clean,
    p_side: body.side === "bride" ? "bride" : "groom",
  });
  if (error) {
    console.error("rsvp failed", error.message);
    return NextResponse.json({ error: "We couldn't save your reply. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true, updated: Boolean((data as { updated?: boolean })?.updated) });
}

function bad(error: string) {
  return NextResponse.json({ error }, { status: 400 });
}
