"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { events, rsvpDeadline, type Side } from "@/lib/wedding";
import { Blossom } from "./Florals";

type Status = "yes" | "no" | "maybe";
const OPTIONS: { v: Status; label: string }[] = [
  { v: "yes", label: "Attending" },
  { v: "no", label: "Not attending" },
  { v: "maybe", label: "Maybe" },
];

export default function Rsvp({ side }: { side: Side }) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [partySize, setPartySize] = useState(1);
  const [message, setMessage] = useState("");
  const [answers, setAnswers] = useState<Partial<Record<string, Status>>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [updated, setUpdated] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const missing = events.find((ev) => !answers[ev.slug]);
    if (missing) {
      setError(`Please let us know about the ${missing.name}.`);
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          partySize,
          message,
          side,
          responses: events.map((ev) => ({ event: ev.slug, status: answers[ev.slug] })),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setUpdated(json.updated);
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("idle");
    }
  }

  const attendingAny = Object.values(answers).some((s) => s === "yes");

  return (
    <div className="mx-auto max-w-xl">
      <p className="-mt-4 mb-10 text-center text-xl italic text-ink-soft">
        Kindly reply by <span className="not-italic text-ink">{rsvpDeadline}</span>
      </p>

      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border border-line bg-white/50 px-6 py-14 text-center"
          >
            <svg viewBox="-34 -34 68 68" className="mx-auto w-14">
              <Blossom r={1} />
            </svg>
            <h3 className="script mt-4 text-5xl text-rose-deep">Thank you</h3>
            <p className="mt-3 text-xl italic text-ink-soft">
              {updated ? "We've updated your reply." : "Your reply has reached us."}{" "}
              {attendingAny ? "We can't wait to celebrate with you." : "You'll be in our hearts on the day."}
            </p>
            <p className="mt-6 text-base text-ink-soft">Plans changed? Reply again with the same mobile number.</p>
            <button type="button" className="btn mt-6" onClick={() => setState("idle")}>
              Edit reply
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-7">
            <label className="block">
              <span className="eyebrow">Full name</span>
              <input className="field mt-2" required minLength={2} maxLength={80} autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </label>
            <div className="grid gap-7 sm:grid-cols-[1fr_9rem]">
              <label className="block">
                <span className="eyebrow">Mobile number</span>
                <input
                  className="field mt-2"
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="98765 43210"
                  pattern="[0-9+\s\-]{10,18}"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>
              <div>
                <span className="eyebrow">Guests</span>
                <div className="mt-2 flex items-center border border-line bg-white/60">
                  <button type="button" className="h-12 w-11 text-2xl text-rose-deep" onClick={() => setPartySize((n) => Math.max(1, n - 1))} aria-label="Fewer guests">
                    −
                  </button>
                  <span className="flex-1 text-center text-2xl tabular-nums lining-nums" aria-live="polite">
                    {partySize}
                  </span>
                  <button type="button" className="h-12 w-11 text-2xl text-rose-deep" onClick={() => setPartySize((n) => Math.min(20, n + 1))} aria-label="More guests">
                    +
                  </button>
                </div>
              </div>
            </div>
            <p className="-mt-4 text-base italic text-ink-soft">Including yourself.</p>

            <fieldset className="space-y-6">
              <legend className="eyebrow mb-4">Which celebrations will you join?</legend>
              {events.map((ev) => (
                <div key={ev.slug} className="border-b border-line pb-5">
                  <p className="text-2xl">
                    {ev.name} <span className="text-base italic text-ink-soft">· {ev.dateLabel.split(",")[0]}</span>
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label={ev.name}>
                    {OPTIONS.map((o) => {
                      const on = answers[ev.slug] === o.v;
                      return (
                        <button
                          type="button"
                          key={o.v}
                          role="radio"
                          aria-checked={on}
                          onClick={() => setAnswers((a) => ({ ...a, [ev.slug]: o.v }))}
                          className={`border px-3 py-2.5 text-base transition-colors ${
                            on ? "border-rose bg-blush text-rose-deep" : "border-line bg-white/50 text-ink-soft hover:border-rose/60"
                          }`}
                        >
                          {o.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </fieldset>

            <label className="block">
              <span className="eyebrow">A note for the couple (optional)</span>
              <textarea className="field mt-2 min-h-24" maxLength={500} value={message} onChange={(e) => setMessage(e.target.value)} />
            </label>

            {error && <p className="text-center text-lg text-rose-deep" role="alert">{error}</p>}

            <div className="text-center">
              <button type="submit" className="btn btn-solid w-full sm:w-auto" disabled={state === "sending"}>
                {state === "sending" ? "Sending…" : "Send my reply"}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
