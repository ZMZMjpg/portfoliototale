import { Reveal, Scrim, Section, SectionHeader } from "../components/ui";
import { education, languages } from "../data/content";

export default function LanguagesFormation() {
  return (
    <Section
      id="formation"
      stage={8}
      label="Langues et formation"
      className="py-24 md:py-32"
    >
      <Scrim variant="left" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-16 border-t border-white/[0.08] pt-12 lg:grid-cols-2 lg:gap-24">
          {/* Langues */}
          <div>
            <SectionHeader index="09" label="Langues" title="Quatre langues, quatre usages." />

            <ul className="mt-10 divide-y divide-white/[0.07]">
              {languages.map((lang, i) => (
                <li key={lang.name}>
                  <Reveal delay={i * 0.05}>
                    <div className="group flex items-center justify-between gap-4 py-4 transition-colors duration-500 hover:bg-white/[0.02]">
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-[9.5px] tracking-[0.2em] text-muted/40">
                          {lang.detail}
                        </span>
                        <span className="text-[1.15rem] text-bone transition-transform duration-500 group-hover:translate-x-1 md:text-[1.35rem]">
                          {lang.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-[9.5px] uppercase tracking-[0.18em] ${
                            lang.tone === "native"
                              ? "text-electric"
                              : lang.tone === "fluent"
                                ? "text-bone/70"
                                : "text-muted/60"
                          }`}
                        >
                          {lang.level}
                        </span>
                        <span
                          className={`h-1 w-1 rounded-full ${
                            lang.tone === "native"
                              ? "bg-electric"
                              : lang.tone === "fluent"
                                ? "bg-bone/60"
                                : "bg-white/20"
                          }`}
                        />
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-sm text-[12px] leading-relaxed text-muted/60">
              L'anglais et le français me permettent de travailler quotidiennement avec des clients
              et des équipes à l'international.
            </p>
          </div>

          {/* Formation */}
          <div>
            <SectionHeader index="10" label="Formation" title="Une base académique solide." />

            <Reveal delay={0.1}>
              <div className="mt-10 border border-white/[0.08] bg-white/[0.015] p-6 transition-colors duration-500 hover:border-white/[0.16] md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric">
                      {education.period}
                    </p>
                    <h3 className="display mt-3 text-[1.6rem] text-bone">{education.school}</h3>
                    <p className="mt-2 max-w-xs text-[12.5px] leading-relaxed text-muted">
                      {education.fullSchool}
                    </p>
                  </div>
                  <span className="hidden h-10 w-10 shrink-0 items-center justify-center border border-white/12 sm:flex">
                    <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                  </span>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-5">
                  <p className="text-[14px] text-bone">{education.degree}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted/60">
                    {education.place}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted/50">
                    <span>2024</span>
                    <span>2027</span>
                  </div>
                  <div className="relative mt-2 h-px bg-white/10">
                    <div className="absolute inset-y-0 left-0 w-[82%] bg-gradient-to-r from-electric/20 to-electric/70" />
                    <span className="absolute -top-[3px] left-[82%] h-[7px] w-[7px] rounded-full bg-electric shadow-[0_0_12px_rgba(110,139,255,0.8)]" />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9.5px] uppercase tracking-[0.16em]">
                    <span className="text-bone/80">{education.status}</span>
                    <span className="h-1 w-1 rounded-full bg-white/20" />
                    <span className="text-muted/60">{education.expected}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
