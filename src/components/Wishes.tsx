"use client";

import { useState } from "react";
import type { Wish } from "@/lib/supabase";
import Reveal from "./Reveal";

export default function Wishes({ initial, pairName }: { initial: Wish[]; pairName: string }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message, website }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setState("sent");
      setName("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("idle");
    }
  }

  return (
    <div className="mx-auto max-w-4xl">
      {initial.length > 0 ? (
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {initial.map((w, i) => (
            <Reveal key={w.id} delay={(i % 3) * 0.08} className="mb-5 break-inside-avoid">
              <figure className="border border-line bg-white/55 px-6 py-6">
                <blockquote className="text-lg italic leading-relaxed text-ink">“{w.message}”</blockquote>
                <figcaption className="script mt-3 text-3xl text-rose-deep">{w.name}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="text-center text-xl italic text-ink-soft">Be the first to leave a blessing for {pairName}.</p>
      )}

      <form onSubmit={submit} className="mx-auto mt-12 max-w-xl space-y-5 border border-line bg-white/40 p-6 sm:p-8">
        {state === "sent" ? (
          <div className="py-6 text-center">
            <p className="script text-4xl text-rose-deep">With gratitude</p>
            <p className="mt-2 text-lg italic text-ink-soft">Your blessing will appear here once the family has seen it.</p>
            <button type="button" className="btn mt-5" onClick={() => setState("idle")}>
              Write another
            </button>
          </div>
        ) : (
          <>
            <p className="eyebrow text-center">Leave a blessing</p>
            <input className="field" placeholder="Your name" required minLength={2} maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
            <textarea
              className="field min-h-28"
              placeholder="Your wishes for the couple"
              required
              minLength={2}
              maxLength={400}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <input
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              name="website"
            />
            {error && <p className="text-center text-rose-deep" role="alert">{error}</p>}
            <div className="text-center">
              <button type="submit" className="btn" disabled={state === "sending"}>
                {state === "sending" ? "Sending…" : "Send blessing"}
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
