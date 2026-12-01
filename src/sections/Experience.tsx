import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { Reveal, Scrim, Section, SectionHeader } from "../components/ui";
import { experiences } from "../data/content";

export default function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="experiences" stage={4} label="Expériences" className="py-24 md:py-36">
      <Scrim variant="left" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              index="05"
              label="Expériences"
              title={
                <>
                  Trois terrains
                  <br />
                  <span className="text-muted">d'apprentissage.</span>
                </>
              }
              intro="Une entreprise, des clients internationaux, puis ma propre structure : chaque étape a ajouté une couche de méthode."
            />

            <div className="mt-10 flex items-center gap-6 border-t border-white/[0.08] pt-6">
              <div>
                <p className="font-display text-2xl text-bone">3</p>
                <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/60">
                  Expériences
                </p>
              </div>
              <span className="h-8 w-px bg-white/10" />
              <div>
                <p className="font-display text-2xl text-bone">170+</p>
                <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/60">
                  Vidéos livrées
                </p>
              </div>
              <span className="h-8 w-px bg-white/10" />
              <div>
                <p className="font-display text-2xl text-bone">2026</p>
                <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/60">
                  Dernière expérience
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute bottom-0 left-[7px] top-2 hidden w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent sm:block" />

            <div className="space-y-4">
              {experiences.map((exp, i) => {
                const isOpen = openIndex === i;
                return (
                  <Reveal key={exp.company} delay={i * 0.06}>
                    <div className="relative sm:pl-10">
                      <span
                        className={`absolute left-0 top-8 hidden h-[15px] w-[15px] items-center justify-center rounded-full border transition-colors duration-500 sm:flex ${
                          isOpen
                            ? "border-electric/60 bg-ink"
                            : "border-white/20 bg-ink"
                        }`}
                        aria-hidden="true"
                      >
                        <span
                          className={`h-[5px] w-[5px] rounded-full transition-colors duration-500 ${
                            isOpen ? "bg-electric" : "bg-white/40"
                          }`}
                        />
                      </span>

                      <article
                        className={`group border transition-all duration-500 ${
                          isOpen
                            ? "border-white/[0.16] bg-white/[0.035]"
                            : "border-white/[0.07] bg-white/[0.012] hover:border-white/[0.13] hover:bg-white/[0.025]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenIndex(isOpen ? null : i)}
                          aria-expanded={isOpen}
                          aria-controls={`exp-${i}`}
                          className="flex w-full items-start justify-between gap-5 px-5 py-5 text-left md:px-7 md:py-6"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                              <span className="font-mono text-[10px] tracking-[0.22em] text-electric">
                                {exp.index}
                              </span>
                              <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/60">
                                {exp.summary}
                              </span>
                              <span className="h-1 w-1 rounded-full bg-white/20" />
                              <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/60">
                                {exp.period}
                              </span>
                            </div>

                            <h3 className="display mt-3 text-[1.45rem] text-bone md:text-[1.85rem]">
                              {exp.company}
                            </h3>
                            <p className="mt-1.5 text-[12.5px] text-muted">
                              {exp.roles.join(" · ")}
                            </p>
                            <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted/50">
                              {exp.place}
                            </p>
                          </div>

                          <span
                            className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center border transition-colors duration-500 ${
                              isOpen
                                ? "border-electric/40 text-electric"
                                : "border-white/15 text-muted group-hover:border-white/30"
                            }`}
                            aria-hidden="true"
                          >
                            {isOpen ? <Minus size={12} /> : <Plus size={12} />}
                          </span>
                        </button>

                        <div
                          id={`exp-${i}`}
                          className="grid transition-all duration-600 ease-out"
                          style={{
                            gridTemplateRows: isOpen ? "1fr" : "0fr",
                            opacity: isOpen ? 1 : 0,
                          }}
                        >
                          <div className="overflow-hidden">
                            <div className="border-t border-white/[0.07] px-5 pb-6 pt-5 md:px-7">
                              <p className="max-w-2xl text-[13px] leading-[1.85] text-muted md:text-[13.5px]">
                                {exp.description}
                              </p>

                              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                                {exp.highlights.map((h) => (
                                  <li
                                    key={h}
                                    className="flex items-start gap-2.5 text-[12.5px] text-bone/70"
                                  >
                                    <span className="mt-[7px] h-[3px] w-[3px] shrink-0 rounded-full bg-electric/70" />
                                    {h}
                                  </li>
                                ))}
                              </ul>

                              {exp.link && (
                                <a
                                  href={exp.link.href}
                                  target="_blank"
                                  rel="noreferrer noopener"
                                  className="link-underline mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-electric"
                                >
                                  {exp.link.label}
                                  <ArrowUpRight size={12} strokeWidth={1.6} />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
