import { ImageResponse } from "next/og";
import type { SideConfig } from "./wedding";

export const ogSize = { width: 1200, height: 630 };

async function googleFont(family: string, text: string) {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

function Petals({ flip }: { flip?: boolean }) {
  return (
    <svg width="300" height="300" viewBox="-60 -60 120 120" style={{ position: "absolute", ...(flip ? { right: -60, bottom: -60, transform: "rotate(180deg)" } : { left: -60, top: -60 }) }}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d="M0 0 C -20 -14 -24 -44 -6 -60 C -2 -54 2 -54 6 -60 C 24 -44 20 -14 0 0Z" transform={`rotate(${a})`} fill="#f2d7d9" stroke="#c9858f" strokeOpacity="0.4" />
      ))}
      <circle r="9" fill="#f6e3c8" />
    </svg>
  );
}

export async function renderInvitationOg(cfg: SideConfig) {
  const names = cfg.pairName;
  const host = cfg.url.replace(/^https?:\/\//, "");
  const [script, serif] = await Promise.all([
    googleFont("Pinyon+Script", names),
    googleFont("Cormorant+Garamond:wght@500", "TOGETHER WITH THEIR FAMILIES SUNDAY 31 JANUARY 2027 CHENNAI · " + host),
  ]);
  const fonts = [
    ...(script ? [{ name: "Pinyon", data: script, weight: 400 as const }] : []),
    ...(serif ? [{ name: "Cormorant", data: serif, weight: 500 as const }] : []),
  ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#fbf7f2", position: "relative", fontFamily: "Cormorant" }}>
        <div style={{ position: "absolute", inset: 28, border: "2px solid #e8d9d3", display: "flex" }} />
        <Petals />
        <Petals flip />
        <div style={{ fontSize: 26, letterSpacing: 10, color: "#7a6a6c" }}>TOGETHER WITH THEIR FAMILIES</div>
        <div style={{ fontFamily: "Pinyon", fontSize: 112, color: "#a8636e", marginTop: 20 }}>{names}</div>
        <div style={{ fontSize: 34, letterSpacing: 8, color: "#4a3b3d", marginTop: 20 }}>SUNDAY · 31 JANUARY 2027 · CHENNAI</div>
        <div style={{ fontSize: 24, color: "#7a6a6c", marginTop: 28 }}>{host}</div>
      </div>
    ),
    { ...ogSize, fonts },
  );
}
