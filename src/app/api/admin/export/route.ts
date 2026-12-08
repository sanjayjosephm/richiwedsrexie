import { isAdmin, overview } from "@/lib/admin";
import { events } from "@/lib/wedding";

export const dynamic = "force-dynamic";

function cell(v: unknown) {
  const s = String(v ?? "");
  // guard against spreadsheet formula injection
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET() {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  const { rsvps } = await overview();
  const header = ["Name", "Mobile", "Guests", "Side", ...events.map((e) => e.name), "Note", "Last updated"];
  const rows = rsvps.map((r) => [
    r.full_name,
    `+${r.phone}`,
    r.party_size,
    r.side === "bride" ? "Bride's" : "Groom's",
    ...events.map((e) => r.responses[e.slug] ?? ""),
    r.message ?? "",
    new Date(r.updated_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
  ]);
  const csv = [header, ...rows].map((row) => row.map(cell).join(",")).join("\r\n");
  return new Response("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="rsvps-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
