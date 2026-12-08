// A sparse layer of petals drifting down behind the content. Pure CSS animation,
// so it costs almost nothing and pauses for people who prefer reduced motion.

type Drop = { left: number; size: number; dur: number; delay: number; sway: number; spin: number; pale: boolean; mobile: boolean };

// hand-placed so petals never bunch up; `mobile: false` ones are hidden on small screens
const DROPS: Drop[] = [
  { left: 4, size: 24, dur: 19, delay: -2, sway: 38, spin: 300, pale: true, mobile: true },
  { left: 15, size: 18, dur: 24, delay: -14, sway: 28, spin: -260, pale: false, mobile: false },
  { left: 27, size: 27, dur: 21, delay: -7, sway: 44, spin: 340, pale: true, mobile: true },
  { left: 39, size: 16, dur: 27, delay: -20, sway: 30, spin: -220, pale: true, mobile: false },
  { left: 52, size: 22, dur: 23, delay: -11, sway: 40, spin: 280, pale: false, mobile: true },
  { left: 64, size: 20, dur: 26, delay: -3, sway: 34, spin: -300, pale: true, mobile: false },
  { left: 76, size: 26, dur: 20, delay: -16, sway: 42, spin: 320, pale: true, mobile: true },
  { left: 88, size: 18, dur: 25, delay: -9, sway: 30, spin: -240, pale: false, mobile: false },
  { left: 96, size: 21, dur: 22, delay: -18, sway: 36, spin: 260, pale: true, mobile: true },
];

export default function FallingPetals() {
  return (
    <div aria-hidden className="petal-sky pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {DROPS.map((d, i) => (
        <span
          key={i}
          className={`petal-fall ${d.mobile ? "" : "max-sm:hidden"}`}
          style={
            {
              left: `${d.left}%`,
              animationDuration: `${d.dur}s`,
              animationDelay: `${d.delay}s`,
              "--sway": `${d.sway}px`,
              "--spin": `${d.spin}deg`,
            } as React.CSSProperties
          }
        >
          <span className="petal-sway" style={{ animationDuration: `${(d.dur / 4).toFixed(1)}s` }}>
            <svg viewBox="-12 -32 24 34" width={d.size} height={Math.round(d.size * 1.4)}>
              <path
                d="M0 0 C -10 -7 -12 -22 -3 -30 C -1 -27 1 -27 3 -30 C 12 -22 10 -7 0 0Z"
                fill={`url(#${d.pale ? "petal-pale" : "petal"})`}
                stroke="#c9858f"
                strokeOpacity={0.3}
                strokeWidth={0.6}
              />
            </svg>
          </span>
        </span>
      ))}
    </div>
  );
}
