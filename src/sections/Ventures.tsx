import { ArrowUpRight } from "lucide-react";
import { Reveal, Scrim, Section, SectionHeader, Tilt } from "../components/ui";
import { ventures } from "../data/content";

const GLYPHS: Record<string, { accent: string; shape: (id: string) => React.ReactNode }> = {
  vyral: {
    accent: "#C9CCD1",
    shape: (id) => (
      <>
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M200 200 L${96 + i * 52} 60`}
            stroke={`url(#${id})`}
            strokeWidth={i === 2 ? 1.4 : 0.7}
            strokeOpacity={i === 2 ? 0.9 : 0.35}
          />
        ))}
        <circle cx="200" cy="200" r="26" fill="none" stroke="#C9CCD1" strokeOpacity="0.5" />
      </>
    ),
  },
  stays: {
    accent: "#D8C2A4",
    shape: (id) => (
      <>
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M${150 + i * 46} 214 v-62 a23 23 0 0 1 46 0 v62`}
            fill="none"
            stroke={`url(#${id})`}
            strokeOpacity={i === 1 ? 0.9 : 0.35}
            strokeWidth={i === 1 ? 1.4 : 0.8}
          />
        ))}
        <circle cx="284" cy="96" r="15" fill="none" stroke="#D8C2A4" strokeOpacity="0.45" />
      </>
    ),
  },
  flipr: {
    accent: "#6E8BFF",
    shape: (id) => (
      <>
        <path d="M110 196 Q200 140 290 196" fill="none" stroke={`url(#${id})`} strokeWidth="1.2" />
        <g transform="rotate(-9 200 172)">
          <rect x="146" y="164" width="108" height="15" rx="7.5" fill={`url(#${id})`} />
        </g>
        {[0, 1].map((i) => (
          <circle
            key={i}
            cx="200"
            cy="172"
            r={34 + i * 26}
            fill="none"
            stroke="#6E8BFF"
            strokeOpacity={0.28 - i * 0.1}
            strokeDasharray="2 7"
          />
        ))}
      </>
    ),
  },
  zed: {
    accent: "#B7A9D6",
    shape: (id) => (
      <>
        <path
          d="M140 92 H262 L140 210 H262"
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="1.6"
          strokeOpacity="0.9"
        />
        <path
          d="M122 76 H280 L122 226 H280"
          fill="none"
          stroke="#B7A9D6"
          strokeOpacity="0.16"
          strokeWidth="0.8"
        />
      </>
    ),
  },
};

function VentureGlyph({ kind }: { kind: string }) {
  const glyph = GLYPHS[kind] ?? GLYPHS.vyral;
  const id = `glyph-${kind}`;
  return (
    <svg viewBox="0 0 400 280" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="60%" stopColor={glyph.accent} stopOpacity="0.55" />
          <stop offset="100%" stopColor="#2a2c31" stopOpacity="0.7" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor={glyph.accent} stopOpacity="0.16" />
          <stop offset="100%" stopColor={glyph.accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="280" fill={`url(#${id}-glow)`} />
      {glyph.shape(id)}
    </svg>
  );
}

const toneStyles: Record<string, string> = {
  active: "border-electric/40 text-electric",
  progress: "border-[#D8C2A4]/40 text-[#D8C2A4]",
  concept: "border-white/20 text-muted",
};

export default function Ventures() {
  return (
    <Section id="initiatives" stage={6} label="Entrepreneuriat et initiatives" className="py-24 md:py-36">
      <Scrim variant="full" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            index="07"
            label="Entrepreneuriat & initiative"
            title={
              <>
                Créer plutôt que
                <br />
                <span className="text-muted">simplement imaginer.</span>
              </>
            }
          />
          <p className="max-w-sm text-[13px] leading-relaxed text-muted md:text-right">
            J'aime explorer des opportunités et transformer des idées en projets concrets. Chaque
            initiative est ici présentée pour ce qu'elle est : une agence active, une plateforme en
            développement, ou un concept en exploration.
          </p>
        </div>

        <div className="mt-14 grid gap-4 border-t border-white/[0.08] pt-10 md:grid-cols-2 md:gap-5">
          {ventures.map((venture, i) => (
            <Reveal key={venture.name} delay={i * 0.07}>
              <Tilt
                className="group h-full"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="relative h-full overflow-hidden border border-white/[0.08] bg-white/[0.015] transition-colors duration-500 hover:border-white/[0.18] hover:bg-white/[0.03]">
                  <div className="relative h-[190px] overflow-hidden border-b border-white/[0.06] md:h-[210px]">
                    <div className="absolute inset-0 opacity-70 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100">
                      <VentureGlyph kind={venture.glyph} />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-transparent to-transparent" />
                    <div className="absolute left-5 top-5 flex items-center gap-3">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-muted/60">
                        {venture.index}
                      </span>
                      <span
                        className={`border px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.18em] ${
                          toneStyles[venture.statusTone]
                        }`}
                      >
                        {venture.status}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 md:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/60">
                          {venture.category}
                        </p>
                        <h3 className="display mt-2 text-[1.5rem] text-bone md:text-[1.75rem]">
                          {venture.name}
                        </h3>
                      </div>
                      {venture.href && (
                        <a
                          href={venture.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-white/12 text-muted transition-all duration-500 hover:-translate-y-0.5 hover:border-white/30 hover:text-bone"
                          aria-label={`${venture.hrefLabel} — ${venture.name}`}
                        >
                          <ArrowUpRight size={13} strokeWidth={1.6} />
                        </a>
                      )}
                    </div>

                    <p className="mt-3 text-[12.5px] leading-[1.8] text-muted">
                      {venture.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {venture.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-white/[0.09] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-bone/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
