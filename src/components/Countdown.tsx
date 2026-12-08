"use client";

import { useEffect, useState } from "react";
import { weddingStart } from "@/lib/wedding";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    { v: Math.floor(s / 86400), l: "Days" },
    { v: Math.floor((s % 86400) / 3600), l: "Hours" },
    { v: Math.floor((s % 3600) / 60), l: "Minutes" },
    { v: s % 60, l: "Seconds" },
  ];
}

export default function Countdown() {
  const target = new Date(weddingStart).getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  if (now !== null && now >= target) {
    return <p className="script text-4xl text-rose-deep">Today we say “I do”</p>;
  }

  return (
    <div className="mx-auto grid max-w-lg grid-cols-4 gap-2 sm:gap-4">
      {parts(now === null ? 0 : target - now).map((p) => (
        <div key={p.l} className="flex flex-col items-center border-y border-line py-4">
          <span className="text-4xl font-medium tabular-nums lining-nums text-ink sm:text-5xl">
            {now === null ? "–" : String(p.v).padStart(2, "0")}
          </span>
          <span className="eyebrow mt-1 !text-[0.58rem] !tracking-[0.24em]">{p.l}</span>
        </div>
      ))}
    </div>
  );
}
