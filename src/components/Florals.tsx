// Hand-built botanical SVG pieces. Gradients are defined once in <FloralDefs />.

type P = { className?: string; style?: React.CSSProperties };

export function FloralDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        <radialGradient id="petal" cx="50%" cy="90%" r="90%">
          <stop offset="0%" stopColor="#c9858f" />
          <stop offset="45%" stopColor="#e7b9bf" />
          <stop offset="100%" stopColor="#f8e6e7" />
        </radialGradient>
        <radialGradient id="petal-pale" cx="50%" cy="90%" r="90%">
          <stop offset="0%" stopColor="#e3b3b9" />
          <stop offset="100%" stopColor="#fdf3f3" />
        </radialGradient>
        <linearGradient id="leaf" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#7d8c66" />
          <stop offset="100%" stopColor="#c3cdb0" />
        </linearGradient>
        <radialGradient id="seal" cx="40%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#e2a5ad" />
          <stop offset="55%" stopColor="#b8707b" />
          <stop offset="100%" stopColor="#8f4e5a" />
        </radialGradient>
      </defs>
    </svg>
  );
}

const PETAL = "M0 0 C -10 -7 -12 -22 -3 -30 C -1 -27 1 -27 3 -30 C 12 -22 10 -7 0 0Z";

export function Blossom({
  x = 0,
  y = 0,
  r = 1,
  rot = 0,
  pale = false,
}: {
  x?: number;
  y?: number;
  r?: number;
  rot?: number;
  pale?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={a}
          d={PETAL}
          transform={`rotate(${a})`}
          fill={`url(#${pale ? "petal-pale" : "petal"})`}
          stroke="#c9858f"
          strokeOpacity={0.25}
          strokeWidth={0.6}
        />
      ))}
      <circle r={4.5} fill="#f6e3c8" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} r={1.1} cx={Math.round(Math.cos((a * Math.PI) / 180) * 600) / 100} cy={Math.round(Math.sin((a * Math.PI) / 180) * 600) / 100} fill="#b98a5e" />
      ))}
    </g>
  );
}

export function Leaf({ x = 0, y = 0, rot = 0, s = 1 }: { x?: number; y?: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C 8 -8 8 -24 0 -34 C -8 -24 -8 -8 0 0Z" fill="url(#leaf)" opacity={0.9} />
      <path d="M0 -2 L0 -30" stroke="#f3f5ee" strokeWidth={0.6} opacity={0.6} />
    </g>
  );
}

function Bud({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C -5 -5 -4 -13 0 -16 C 4 -13 5 -5 0 0Z" fill="url(#petal)" />
      <path d="M0 0 C -4 -2 -5 -6 -4 -8 M0 0 C 4 -2 5 -6 4 -8" stroke="#7d8c66" strokeWidth={1} fill="none" />
    </g>
  );
}

/** A trailing sprig: curved stem, leaves, two blossoms and buds. Drawn in a 220x220 box. */
export function Sprig({ className, style }: P) {
  return (
    <svg viewBox="0 0 220 220" className={className} style={style} aria-hidden>
      <path d="M10 210 C 60 170 90 120 120 80 C 140 52 165 30 200 14" stroke="#8f9c78" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <path d="M78 140 C 60 120 52 100 54 80" stroke="#8f9c78" strokeWidth={1.2} fill="none" />
      <path d="M150 48 C 160 70 178 80 196 84" stroke="#8f9c78" strokeWidth={1.2} fill="none" />
      <Leaf x={40} y={186} rot={-60} s={0.9} />
      <Leaf x={62} y={162} rot={30} s={0.8} />
      <Leaf x={98} y={112} rot={-50} s={0.85} />
      <Leaf x={112} y={96} rot={40} s={0.7} />
      <Leaf x={140} y={62} rot={-40} s={0.7} />
      <Leaf x={172} y={34} rot={60} s={0.65} />
      <Bud x={54} y={80} rot={-10} s={1.1} />
      <Bud x={196} y={84} rot={70} s={0.9} />
      <Blossom x={124} y={78} r={0.95} rot={12} />
      <Blossom x={200} y={14} r={0.6} rot={40} pale />
      <Blossom x={80} y={138} r={0.55} rot={-20} pale />
    </svg>
  );
}

/** Small centered flourish used between sections. */
export function Flourish({ className }: P) {
  return (
    <svg viewBox="0 0 240 40" className={className} aria-hidden>
      <path d="M10 20 H 95" stroke="#d8bcbd" strokeWidth={1} />
      <path d="M145 20 H 230" stroke="#d8bcbd" strokeWidth={1} />
      <Leaf x={104} y={22} rot={-100} s={0.45} />
      <Leaf x={136} y={22} rot={100} s={0.45} />
      <Blossom x={120} y={20} r={0.42} />
    </svg>
  );
}

/** Wax seal with the R&R monogram. */
export function WaxSeal({ className, style }: P) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden>
      <path
        d="M60 4 C 72 6 78 2 88 9 C 98 16 104 14 110 26 C 116 38 118 44 116 58 C 114 72 118 80 110 92 C 102 104 96 108 84 113 C 72 118 66 115 54 116 C 42 117 34 112 24 104 C 14 96 8 90 5 76 C 2 62 6 54 6 44 C 6 32 14 24 22 16 C 32 7 46 2 60 4Z"
        fill="url(#seal)"
      />
      <circle cx="60" cy="60" r="40" fill="none" stroke="#f3c9ce" strokeOpacity={0.55} strokeWidth={1.2} />
      <circle cx="60" cy="60" r="35" fill="none" stroke="#7d3f4a" strokeOpacity={0.35} strokeWidth={0.8} />
      <text x="47" y="71" textAnchor="middle" fontFamily="var(--font-pinyon)" fontSize="34" fill="#fbe6e8" opacity={0.95}>
        R
      </text>
      <text x="60" y="66" textAnchor="middle" fontFamily="var(--font-cormorant)" fontSize="12" fill="#fbe6e8" opacity={0.85}>
        &amp;
      </text>
      <text x="74" y="78" textAnchor="middle" fontFamily="var(--font-pinyon)" fontSize="34" fill="#fbe6e8" opacity={0.95}>
        R
      </text>
    </svg>
  );
}
