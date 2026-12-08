import { sides } from "@/lib/wedding";

function stamp(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}
function esc(s: string) {
  return s.replace(/[\\,;]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");
}

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cfg = sides[new URL(req.url).searchParams.get("side") === "bride" ? "bride" : "groom"];
  const e = cfg.events.find((x) => x.slug === slug);
  if (!e) return new Response("Not found", { status: 404 });

  const when = e.allDay
    ? [
        `DTSTART;VALUE=DATE:${e.start.replace(/-/g, "")}`,
        `DTEND;VALUE=DATE:${new Date(new Date(e.start).getTime() + 86400000).toISOString().slice(0, 10).replace(/-/g, "")}`,
      ]
    : [`DTSTART:${stamp(e.start)}`, `DTEND:${stamp(e.end ?? e.start)}`];

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Richi weds Rexie//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${e.slug}@richiwedsrexie.com`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    ...when,
    `SUMMARY:${esc(`${e.name} · ${cfg.pairName}`)}`,
    `DESCRIPTION:${esc(`${e.blurb}\n${cfg.url}`)}`,
    e.venue ? `LOCATION:${esc(`${e.venue.name}, ${e.venue.area}`)}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .filter(Boolean)
    .join("\r\n");

  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${e.slug}.ics"`,
    },
  });
}
