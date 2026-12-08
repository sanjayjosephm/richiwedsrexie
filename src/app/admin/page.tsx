import type { Metadata } from "next";
import { isAdmin, overview, type AdminRsvp } from "@/lib/admin";
import { events, rsvpDeadline, sides } from "@/lib/wedding";
import { logout, moderateWish } from "./actions";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Family Desk · Richard & Rexiline", robots: { index: false } };
export const dynamic = "force-dynamic";

const SIDE = { groom: "Groom's", bride: "Bride's" } as const;
const LABEL = { yes: "Attending", no: "Not attending", maybe: "Maybe" } as const;

function tally(rsvps: AdminRsvp[], slug: string) {
  let guests = 0, yes = 0, maybe = 0, no = 0, maybeGuests = 0;
  for (const r of rsvps) {
    const s = r.responses[slug];
    if (s === "yes") { yes++; guests += r.party_size; }
    if (s === "maybe") { maybe++; maybeGuests += r.party_size; }
    if (s === "no") no++;
  }
  return { guests, yes, maybe, no, maybeGuests };
}

function waLink(r: AdminRsvp) {
  const cfg = sides[r.side === "bride" ? "bride" : "groom"];
  const text = `Hi ${r.full_name.split(" ")[0]}! A gentle reminder from ${cfg.pairName}'s family. Please confirm whether you can join us by ${rsvpDeadline}: ${cfg.url}/#rsvp`;
  return `https://wa.me/${r.phone}?text=${encodeURIComponent(text)}`;
}

export default async function AdminPage() {
  if (!(await isAdmin())) {
    return (
      <main className="relative z-[1] mx-auto max-w-lg px-4 py-28 text-center">
        <p className="eyebrow">Richard &amp; Rexiline</p>
        <h1 className="script mt-3 text-6xl text-rose-deep">Family Desk</h1>
        <LoginForm />
      </main>
    );
  }

  const { rsvps, wishes } = await overview();
  const pending = wishes.filter((w) => !w.approved);
  const shown = wishes.filter((w) => w.approved);

  return (
    <main className="relative z-[1] mx-auto max-w-6xl px-4 py-12">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="eyebrow">Richard &amp; Rexiline</p>
          <h1 className="script text-5xl text-rose-deep">Family Desk</h1>
        </div>
        <div className="flex gap-2">
          <a className="btn" href="/api/admin/export">Download CSV</a>
          <form action={logout}>
            <button className="btn">Sign out</button>
          </form>
        </div>
      </header>

      <section className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {events.map((e) => {
          const t = tally(rsvps, e.slug);
          return (
            <div key={e.slug} className="border border-line bg-white/60 p-5">
              <p className="eyebrow !text-[0.6rem]">{e.name}</p>
              <p className="mt-2 text-5xl font-medium tabular-nums lining-nums">{t.guests}</p>
              <p className="text-ink-soft">guests attending</p>
              <p className="mt-3 text-sm text-ink-soft">
                {t.yes} attending · {t.maybe} maybe ({t.maybeGuests} guests) · {t.no} not attending
              </p>
            </div>
          );
        })}
      </section>
      <p className="mt-3 text-ink-soft">
        {rsvps.length} replies in total · {rsvps.reduce((n, r) => n + r.party_size, 0)} people across all replies
      </p>
      <p className="text-ink-soft">
        {(["groom", "bride"] as const)
          .map((sd) => {
            const list = rsvps.filter((r) => r.side === sd);
            return `${SIDE[sd]} invitation: ${list.length} replies, ${list.reduce((n, r) => n + r.party_size, 0)} people`;
          })
          .join(" · ")}
      </p>

      <section className="mt-10">
        <h2 className="eyebrow mb-3">Replies</h2>
        <div className="overflow-x-auto border border-line bg-white/60">
          <table className="w-full min-w-[840px] text-left text-base">
            <thead className="eyebrow !text-[0.58rem]">
              <tr className="border-b border-line">
                <th className="p-3">Name</th>
                <th className="p-3">Mobile</th>
                <th className="p-3">Guests</th>
                <th className="p-3">Side</th>
                {events.map((e) => (
                  <th key={e.slug} className="p-3">{e.name}</th>
                ))}
                <th className="p-3">Note</th>
                <th className="p-3" />
              </tr>
            </thead>
            <tbody>
              {rsvps.length === 0 && (
                <tr>
                  <td colSpan={events.length + 6} className="p-6 text-center italic text-ink-soft">No replies yet.</td>
                </tr>
              )}
              {rsvps.map((r) => (
                <tr key={r.id} className="border-b border-line/70 align-top">
                  <td className="p-3 font-medium">{r.full_name}</td>
                  <td className="p-3 tabular-nums lining-nums">+{r.phone}</td>
                  <td className="p-3 tabular-nums lining-nums">{r.party_size}</td>
                  <td className="p-3">{SIDE[r.side] ?? "Groom's"}</td>
                  {events.map((e) => {
                    const s = r.responses[e.slug];
                    return (
                      <td key={e.slug} className={`p-3 ${s === "yes" ? "text-sage-deep" : s === "no" ? "text-ink-soft" : "text-rose-deep"}`}>
                        {s ? LABEL[s] : "—"}
                      </td>
                    );
                  })}
                  <td className="max-w-56 p-3 italic text-ink-soft">{r.message}</td>
                  <td className="p-3">
                    {Object.values(r.responses).includes("maybe") && (
                      <a className="whitespace-nowrap text-rose-deep underline underline-offset-4" href={waLink(r)} target="_blank" rel="noreferrer">
                        Remind on WhatsApp
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-2">
        {[
          { title: `Waiting for approval (${pending.length})`, list: pending, approved: false },
          { title: `On the site (${shown.length})`, list: shown, approved: true },
        ].map((col) => (
          <div key={col.title}>
            <h2 className="eyebrow mb-3">{col.title}</h2>
            <ul className="space-y-3">
              {col.list.length === 0 && <li className="italic text-ink-soft">Nothing here.</li>}
              {col.list.map((w) => (
                <li key={w.id} className="border border-line bg-white/60 p-4">
                  <p className="italic">“{w.message}”</p>
                  <p className="mt-1 font-medium">{w.name}</p>
                  <form className="mt-3 flex gap-2">
                    <button formAction={moderateWish.bind(null, w.id, col.approved ? "hide" : "approve")} className="btn !px-4 !py-2">
                      {col.approved ? "Hide" : "Approve"}
                    </button>
                    <button formAction={moderateWish.bind(null, w.id, "delete")} className="btn !border-line !px-4 !py-2 !text-ink-soft">
                      Delete
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}
