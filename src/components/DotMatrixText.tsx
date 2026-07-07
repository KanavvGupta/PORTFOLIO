"use client";

/**
 * Dot-matrix display type: each glyph is a 5x7 grid of dots,
 * rendered as SVG circles — echoes NUDOT's dotted marquee letters.
 */
const GLYPHS: Record<string, number[]> = {
  // 5 columns x 7 rows, row-major bitmasks
  S: [0b01111, 0b10000, 0b10000, 0b01110, 0b00001, 0b00001, 0b11110],
  Y: [0b10001, 0b10001, 0b01010, 0b00100, 0b00100, 0b00100, 0b00100],
  T: [0b11111, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100],
  E: [0b11111, 0b10000, 0b10000, 0b11110, 0b10000, 0b10000, 0b11111],
  M: [0b10001, 0b11011, 0b10101, 0b10101, 0b10001, 0b10001, 0b10001],
  " ": [0, 0, 0, 0, 0, 0, 0],
};

export default function DotMatrixText({
  text,
  dotSize = 7,
  gap = 4,
  className = "",
}: {
  text: string;
  dotSize?: number;
  gap?: number;
  className?: string;
}) {
  const cell = dotSize + gap;
  const charW = 5 * cell + cell; // glyph + spacing column
  const height = 7 * cell;
  const chars = text.toUpperCase().split("");
  const width = chars.length * charW;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role="img"
      aria-label={text}
    >
      {chars.map((ch, ci) => {
        const rows = GLYPHS[ch] ?? GLYPHS[" "];
        return rows.map((mask, r) =>
          Array.from({ length: 5 }, (_, c) =>
            mask & (1 << (4 - c)) ? (
              <circle
                key={`${ci}-${r}-${c}`}
                cx={ci * charW + c * cell + dotSize / 2}
                cy={r * cell + dotSize / 2}
                r={dotSize / 2}
                fill="currentColor"
              />
            ) : null,
          ),
        );
      })}
    </svg>
  );
}
