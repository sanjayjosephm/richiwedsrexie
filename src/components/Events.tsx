"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Side, WeddingEvent } from "@/lib/wedding";
import { Blossom } from "./Florals";
import Reveal from "./Reveal";
import VenueMap from "./VenueMap";

// deterministic scatter so server and client agree
function rand(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
}
const PETALS = Array.from({ length: 26 }, (_, i) => ({
  left: rand(i, 1) * 100,
  top: rand(i, 2) * 100,
  rot: rand(i, 3) * 360,
  size: 18 + rand(i, 4) * 26,
  dx: (rand(i, 5) - 0.5) * 700,
  dy: -200 - rand(i, 6) * 500,
  spin: (rand(i, 7) - 0.5) * 720,
  delay: rand(i, 8) * 0.25,
}));

function Petal({ size }: { size: number }) {
  return (
    <svg viewBox="-12 -32 24 34" width={size} height={size * 1.4}>
      <path d="M0 0 C -10 -7 -12 -22 -3 -30 C -1 -27 1 -27 3 -30 C 12 -22 10 -7 0 0Z" fill="url(#petal-pale)" stroke="#c9858f" strokeOpacity={0.3} strokeWidth={0.6} />
    </svg>
  );
}

function googleCalUrl(e: WeddingEvent, pairName: string) {
  const fmt = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const dates = e.allDay
    ? `${e.start.replace(/-/g, "")}/${new Date(new Date(e.start).getTime() + 86400000).toISOString().slice(0, 10).replace(/-/g, "")}`
    : `${fmt(e.start)}/${fmt(e.end ?? e.start)}`;
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: `${e.name} · ${pairName}`,
    dates,
    details: e.blurb,
    location: e.venue ? `${e.venue.name}, ${e.venue.area}` : "",
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}

function EventCard({ e, index, pairName, side }: { e: WeddingEvent; index: number; pairName: string; side: Side }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <Reveal delay={index * 0.08}>
      <article className="relative overflow-hidden border border-line bg-white/50 px-5 py-12 text-center sm:px-10">
        <span className="pointer-events-none absolute inset-2 border border-line/60" aria-hidden />
        <p className="eyebrow">{e.subtitle}</p>
        <h3 className="script mt-3 text-5xl text-rose-deep sm:text-6xl">{e.name}</h3>

        <div className={`transition-[filter,opacity] duration-700 ${revealed ? "" : "select-none opacity-60 blur-[6px]"}`} aria-hidden={!revealed}>
          <p className="mx-auto mt-4 max-w-md text-lg italic text-ink-soft">{e.blurb}</p>
          <div className="mx-auto my-6 h-px w-14 bg-rose/40" />
          <p className="text-2xl font-medium">{e.dateLabel}</p>
          {e.timeLabel && <p className="text-xl text-ink-soft">{e.timeLabel}</p>}
          {!e.venue && <p className="mt-2 text-lg italic text-ink-soft">Venue details to follow</p>}

          {e.venue && (
            <div className="mt-10">
              <VenueMap venue={e.venue} />
            </div>
          )}

          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a className="eyebrow !text-[0.62rem] text-rose-deep underline decoration-rose/30 underline-offset-4 hover:text-rose" href={googleCalUrl(e, pairName)} target="_blank" rel="noreferrer">
              Google Calendar
            </a>
            <a className="eyebrow !text-[0.62rem] text-rose-deep underline decoration-rose/30 underline-offset-4 hover:text-rose" href={`/api/calendar/${e.slug}?side=${side}`}>
              Apple / Outlook
            </a>
          </div>
        </div>

        <AnimatePresence>
          {!revealed && (
            <motion.button
              type="button"
              onClick={() => setRevealed(true)}
              className="absolute inset-x-0 bottom-0 top-[150px] cursor-pointer"
              aria-label={`Reveal details for ${e.name}`}
              exit={{ opacity: 1 }}
              transition={{ duration: 1.4 }}
            >
              {PETALS.map((p, i) => (
                <motion.span
                  key={i}
                  className="absolute"
                  style={{ left: `${p.left}%`, top: `${p.top}%`, rotate: p.rot }}
                  exit={{ x: p.dx, y: p.dy, rotate: p.rot + p.spin, opacity: 0 }}
                  transition={{ duration: 1.1, delay: p.delay, ease: [0.3, 0.6, 0.4, 1] }}
                >
                  <Petal size={p.size} />
                </motion.span>
              ))}
              <motion.span
                className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 rounded-full border border-line bg-paper/90 px-7 py-5 shadow-sm"
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <svg viewBox="-34 -34 68 68" className="w-9">
                  <Blossom r={1} />
                </svg>
                <span className="eyebrow !text-[0.6rem] text-rose-deep">Tap to unveil</span>
              </motion.span>
            </motion.button>
          )}
        </AnimatePresence>
      </article>
    </Reveal>
  );
}

export default function Events({ events, pairName, side }: { events: WeddingEvent[]; pairName: string; side: Side }) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-10">
      {events.map((e, i) => (
        <EventCard key={e.slug} e={e} index={i} pairName={pairName} side={side} />
      ))}
    </div>
  );
}
