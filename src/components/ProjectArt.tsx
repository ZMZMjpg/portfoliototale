/**
 * Abstract, deliberately non-literal artwork used instead of fake screenshots.
 * Every variant is generated from geometry so nothing pretends to be real UI.
 */
export default function ProjectArt({ variant }: { variant: number }) {
  const uid = `art-${variant}`;
  const stroke = "rgba(245,245,245,0.5)";
  const faint = "rgba(245,245,245,0.14)";
  const accent = "#6E8BFF";

  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="Représentation graphique abstraite du projet"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#15161a" />
          <stop offset="55%" stopColor="#0d0e11" />
          <stop offset="100%" stopColor="#080808" />
        </linearGradient>
        <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3f4f6" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#8f949e" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#2a2c31" stopOpacity="0.7" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${uid}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(245,245,245,0.045)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="400" height="300" fill={`url(#${uid}-bg)`} />
      <rect width="400" height="300" fill={`url(#${uid}-grid)`} />
      <rect width="400" height="300" fill={`url(#${uid}-glow)`} />

      {variant === 0 && (
        <g>
          {[70, 52, 34].map((r, i) => (
            <circle
              key={r}
              cx="200"
              cy="150"
              r={r}
              fill="none"
              stroke={i === 0 ? stroke : faint}
              strokeWidth="1"
              strokeDasharray={i === 1 ? "2 6" : undefined}
            />
          ))}
          <line x1="60" y1="150" x2="340" y2="150" stroke={faint} />
          {[70, 130, 200, 270, 330].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy="150" r={i === 2 ? 5 : 3} fill={i === 2 ? accent : stroke} />
              <circle
                cx={x}
                cy="150"
                r="9"
                fill="none"
                stroke={i === 2 ? accent : faint}
                strokeOpacity="0.6"
              />
            </g>
          ))}
          <path
            d="M70 210 H130 V232 H200 V210 H270 V232 H330"
            fill="none"
            stroke={faint}
            strokeWidth="1"
          />
        </g>
      )}

      {variant === 1 && (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const h = [40, 72, 54, 96, 64, 84][i];
            return (
              <rect
                key={i}
                x={78 + i * 42}
                y={210 - h}
                width="20"
                height={h}
                fill={i === 3 ? "url(#" + uid + "-metal)" : "rgba(245,245,245,0.08)"}
                stroke={i === 3 ? accent : faint}
                strokeWidth={i === 3 ? 1 : 0.6}
              />
            );
          })}
          <path
            d="M78 210 H320"
            stroke={stroke}
            strokeWidth="1"
          />
          <circle cx="300" cy="82" r="30" fill="none" stroke={accent} strokeOpacity="0.5" />
          <path d="M300 62 A20 20 0 0 1 313 98" fill="none" stroke={accent} strokeWidth="3" />
          <text
            x="300"
            y="88"
            textAnchor="middle"
            fill="rgba(245,245,245,0.75)"
            fontFamily="monospace"
            fontSize="12"
          >
            %
          </text>
        </g>
      )}

      {variant === 2 && (
        <g>
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => {
              const x = 80 + col * 62 + row * 26;
              const y = 96 + row * 46;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={x}
                  y={y}
                  width="52"
                  height="36"
                  fill="rgba(245,245,245,0.035)"
                  stroke={row === 1 && col === 2 ? accent : faint}
                  strokeWidth="1"
                />
              );
            }),
          )}
          <path
            d="M106 114 H132 H158 M106 160 H132 M132 160 V196 M184 114 V160"
            stroke="rgba(245,245,245,0.2)"
            fill="none"
          />
        </g>
      )}

      {variant === 3 && (
        <g>
          <rect
            x="60"
            y="86"
            width="200"
            height="128"
            fill="rgba(245,245,245,0.03)"
            stroke={faint}
          />
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={60}
              y={86 + i * 32}
              width="200"
              height="1"
              fill="rgba(245,245,245,0.07)"
            />
          ))}
          <path d="M150 124 L196 150 L150 176 Z" fill="none" stroke={accent} strokeWidth="1.4" />
          <path d="M278 86 V214" stroke={stroke} />
          {[100, 138, 176, 204].map((y, i) => (
            <rect
              key={y}
              x="290"
              y={y}
              width={i === 1 ? 54 : 34}
              height="6"
              fill={i === 1 ? accent : "rgba(245,245,245,0.2)"}
            />
          ))}
        </g>
      )}

      {variant === 4 && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const angle = -90 + (i - 3) * 17;
            return (
              <path
                key={i}
                d={`M200 240 L${200 + Math.cos((angle * Math.PI) / 180) * 210} ${
                  240 + Math.sin((angle * Math.PI) / 180) * 210
                }`}
                stroke={i === 3 ? accent : faint}
                strokeWidth={i === 3 ? 1.2 : 0.8}
              />
            );
          })}
          {[60, 95, 130].map((r) => (
            <circle key={r} cx="200" cy="240" r={r} fill="none" stroke={faint} />
          ))}
          <circle cx="200" cy="240" r="16" fill="url(#art-4-metal)" />
        </g>
      )}

      {variant === 5 && (
        <g>
          {[0, 1, 2].map((layer) =>
            [0, 1, 2].map((col) => {
              const x = 116 + col * 58 + layer * 22;
              const y = 168 - layer * 38;
              return (
                <g key={`${layer}-${col}`}>
                  <rect
                    x={x}
                    y={y}
                    width="46"
                    height="34"
                    fill={layer === 2 ? "rgba(245,245,245,0.08)" : "rgba(245,245,245,0.03)"}
                    stroke={layer === 2 && col === 1 ? accent : faint}
                  />
                  <path
                    d={`M${x} ${y} l22 -18 h46 l-22 18`}
                    fill="none"
                    stroke={faint}
                  />
                </g>
              );
            }),
          )}
        </g>
      )}

      {variant === 6 && (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={88 + i * 82}
                y={112}
                width="58"
                height="42"
                fill="rgba(245,245,245,0.03)"
                stroke={i === 1 ? accent : faint}
              />
              <rect
                x={88 + i * 82}
                y={162}
                width="58"
                height="42"
                fill="rgba(245,245,245,0.02)"
                stroke={faint}
              />
            </g>
          ))}
          <path d="M146 133 H170 M228 133 H252 M117 154 V162 M258 154 V162" stroke={stroke} />
          <path d="M88 226 H316" stroke={faint} strokeDasharray="3 5" />
        </g>
      )}

      {variant === 7 && (
        <g>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${132 + i * 46} 200 v-52 a26 26 0 0 1 52 0 v52`}
              fill="none"
              stroke={i === 1 ? stroke : faint}
              strokeWidth="1.2"
            />
          ))}
          <circle cx="268" cy="92" r="20" fill="none" stroke={accent} strokeOpacity="0.7" />
          <path d="M120 200 H290" stroke={faint} />
          <path d="M120 214 H290" stroke="rgba(245,245,245,0.06)" />
        </g>
      )}

      {variant === 8 && (
        <g>
          <path
            d="M96 196 Q200 128 304 196"
            fill="none"
            stroke={stroke}
            strokeWidth="1.2"
          />
          <g transform="rotate(-8 200 170)">
            <rect
              x="132"
              y="162"
              width="136"
              height="18"
              rx="9"
              fill="url(#art-8-metal)"
            />
            <rect x="132" y="162" width="136" height="18" rx="9" fill="none" stroke={accent} strokeOpacity="0.4" />
          </g>
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx="200"
              cy="171"
              r={30 + i * 26}
              fill="none"
              stroke={faint}
              strokeDasharray="2 7"
            />
          ))}
        </g>
      )}

      <rect x="0" y="0" width="400" height="300" fill="none" stroke="rgba(255,255,255,0.06)" />
    </svg>
  );
}
