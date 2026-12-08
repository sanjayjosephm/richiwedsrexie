"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { mapsDirectionsUrl, mapsEmbedUrl, mapsSearchUrl, type Venue } from "@/lib/wedding";
import { Blossom, Leaf } from "./Florals";

function Pin({ size = 44 }: { size?: number }) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2" style={{ width: size, height: size * 1.3, marginLeft: -size / 2, marginTop: -size * 1.3 }}>
      <span className="pin-pulse absolute bottom-[-6px] left-1/2 -ml-3 h-6 w-6 rounded-full bg-rose/50" />
      <svg viewBox="0 0 40 52" className="relative h-full w-full drop-shadow-[0_6px_6px_rgba(110,50,60,0.35)]">
        <path d="M20 51 C 20 51 3 31 3 19 A 17 17 0 0 1 37 19 C 37 31 20 51 20 51Z" fill="url(#seal)" />
        <circle cx="20" cy="19" r="10.5" fill="#fbf7f2" />
        <g transform="translate(20 19)">
          <Blossom r={0.3} />
        </g>
      </svg>
    </div>
  );
}

/** Arched, tinted map window. Interactive=false shows a still preview. */
function MapWindow({ venue, interactive, zoom }: { venue: Venue; interactive: boolean; zoom: number }) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-blush-soft ${interactive ? "rounded-t-[140px]" : "rounded-t-[999px]"}`}>
      <iframe
        title={`Map of ${venue.name}`}
        src={mapsEmbedUrl(venue, zoom)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={`absolute border-0 ${interactive ? "map-tint-soft inset-0 h-full w-full" : "map-tint pointer-events-none"}`}
        style={interactive ? undefined : { left: -220, top: -160, width: "calc(100% + 440px)", height: "calc(100% + 320px)" }}
        tabIndex={interactive ? 0 : -1}
      />
      {/* soft vignette so the map melts into the paper */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          interactive ? "shadow-[inset_0_0_18px_4px_rgba(251,247,242,0.8)]" : "shadow-[inset_0_0_40px_18px_rgba(251,247,242,0.9)]"
        }`}
      />
      {!interactive && <Pin />}
    </div>
  );
}

export default function VenueMap({ venue }: { venue: Venue }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(`${venue.name}, ${venue.area}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked; nothing to do */
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative mx-auto block w-full max-w-[260px] cursor-pointer text-left"
        aria-label={`Open map for ${venue.name}`}
      >
        <div className="relative rounded-t-[999px] border border-line bg-paper p-2 shadow-[0_18px_40px_-24px_rgba(120,70,75,0.5)] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="aspect-[4/5]">
            <MapWindow venue={venue} interactive={false} zoom={14} />
          </div>
          <div className="pointer-events-none absolute -bottom-3 -left-4 w-16 rotate-[-20deg]">
            <svg viewBox="-40 -40 80 80">
              <Leaf x={-8} y={10} rot={-50} s={0.9} />
              <Leaf x={8} y={10} rot={40} s={0.7} />
              <Blossom r={0.75} />
            </svg>
          </div>
        </div>
        <div className="mt-4 text-center">
          <p className="text-xl font-medium leading-tight">{venue.name}</p>
          <p className="text-base italic text-ink-soft">{venue.area}</p>
          <p className="eyebrow mt-2 !text-[0.6rem] text-rose-deep transition-colors group-hover:text-rose">View the map ↗</p>
        </div>
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                className="fixed inset-0 z-[60] flex items-end justify-center bg-[rgba(74,59,61,0.35)] backdrop-blur-sm sm:items-center sm:p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={venue.name}
                  className="relative flex h-[88svh] w-full max-w-xl flex-col rounded-t-[28px] bg-paper p-4 shadow-2xl sm:h-[82vh] sm:rounded-[6px] sm:p-6"
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 80, opacity: 0 }}
                  transition={{ type: "spring", damping: 28, stiffness: 260 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper text-xl text-ink-soft hover:text-rose-deep"
                    aria-label="Close map"
                  >
                    ×
                  </button>
                  <div className="pr-10 text-center sm:pr-0">
                    <p className="eyebrow">Find your way</p>
                    <h3 className="script mt-1 text-4xl text-rose-deep">{venue.name}</h3>
                    <p className="italic text-ink-soft">{venue.area}</p>
                  </div>
                  <div className="mt-4 min-h-0 flex-1 border border-line p-1.5">
                    <MapWindow venue={venue} interactive zoom={15} />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    <a className="btn btn-solid col-span-2 sm:col-span-1" href={mapsDirectionsUrl(venue)} target="_blank" rel="noreferrer">
                      Directions
                    </a>
                    <a className="btn" href={mapsSearchUrl(venue)} target="_blank" rel="noreferrer">
                      Google Maps
                    </a>
                    <button type="button" className="btn" onClick={copy}>
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
