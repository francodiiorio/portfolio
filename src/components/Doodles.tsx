// Trazos "a mano" en SVG. Los que llevan la clase `draw` se dibujan al entrar en pantalla.

type DoodleProps = { className?: string; style?: React.CSSProperties };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function Underline({ className = "", style }: DoodleProps) {
  return (
    <svg viewBox="0 0 240 16" preserveAspectRatio="none" className={`draw ${className}`} style={style} strokeWidth={3} {...stroke}>
      <path pathLength={1} d="M3 11 C 45 5, 90 4, 130 7 S 205 11, 237 5" />
    </svg>
  );
}

export function CircleMark({ className = "", style }: DoodleProps) {
  return (
    <svg viewBox="0 0 200 80" preserveAspectRatio="none" className={`draw ${className}`} style={style} strokeWidth={2.5} {...stroke}>
      <path
        pathLength={1}
        d="M112 7 C 62 2, 12 14, 9 40 C 6 66, 70 77, 118 72 C 168 67, 195 52, 191 31 C 187 12, 140 3, 86 10"
      />
    </svg>
  );
}

export function Arrow({ className = "", style }: DoodleProps) {
  return (
    <svg viewBox="0 0 100 70" className={`draw ${className}`} style={style} strokeWidth={2.5} {...stroke}>
      <path pathLength={1} d="M6 8 C 34 2, 70 14, 82 52" />
      <path pathLength={1} d="M68 44 L 83 54 L 91 37" style={{ animationDelay: "calc(var(--draw-delay, 0.25s) + 0.7s)" }} />
    </svg>
  );
}

export function Check({ className = "", style }: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" className={`draw ${className}`} style={style} strokeWidth={2.6} {...stroke}>
      <path pathLength={1} d="M4 13 C 6 15, 8 17, 9.5 18.5 C 12 13, 15.5 8.5, 20.5 4.5" />
    </svg>
  );
}

/** Marca de taza de café sobre la hoja. */
export function CoffeeStain({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`pointer-events-none ${className}`} aria-hidden>
      <g fill="none" stroke="#6f4e37" strokeLinecap="round">
        <path
          d="M100 20 C 150 17, 183 52, 181 101 C 179 150, 145 181, 98 181 C 50 181, 19 147, 20 99 C 21 53, 55 22, 100 20 Z"
          strokeWidth="6"
          opacity="0.2"
        />
        <path d="M58 34 C 30 54, 21 92, 30 130" strokeWidth="3" opacity="0.22" />
        <path d="M152 160 C 132 176, 102 184, 72 176" strokeWidth="4" opacity="0.18" />
        <path d="M170 64 C 178 80, 181 96, 179 112" strokeWidth="2" opacity="0.2" />
      </g>
      <circle cx="191" cy="56" r="4" fill="#6f4e37" opacity="0.16" />
      <circle cx="12" cy="150" r="2.5" fill="#6f4e37" opacity="0.14" />
    </svg>
  );
}

const noteColors = {
  yellow: "bg-[#fff0a3]",
  pink: "bg-[#ffd4dc]",
  blue: "bg-[#cfe4ff]",
  green: "bg-[#d6f0c4]",
};

/** Post-it pegado sobre la hoja: mismo color de día y de noche, como un papel de verdad. */
export function PostIt({
  color = "yellow",
  rotate = 0,
  className = "",
  children,
}: {
  color?: keyof typeof noteColors;
  rotate?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`relative p-5 text-[#26272d] shadow-[0_10px_18px_-10px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:rotate-0 dark:brightness-[0.9] ${noteColors[color]} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <span className="absolute inset-x-0 top-0 h-5 bg-black/[0.04]" aria-hidden />
      {children}
    </div>
  );
}
