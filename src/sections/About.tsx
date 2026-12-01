import { useState } from "react";
import { Reveal, Scrim, Section, SectionHeader } from "../components/ui";
import { dimensions } from "../data/content";

export default function About() {
  const [active, setActive] = useState(0);

  return (
    <Section
      id="a-propos"
      stage={1}
      label="À propos"
      className="py-24 md:py-36"
    >
      <Scrim variant="left" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
          {/* copy */}
          <div>
            <SectionHeader
              index="02"
              label="À propos"
              title={
                <>
                  Bienvenue dans
                  <br />
                  <span className="text-muted">mon univers.</span>
                </>
              }
            />

            <div className="mt-9 max-w-xl space-y-5 text-[14px] leading-[1.85] text-muted md:text-[15px]">
              <Reveal delay={0.05}>
                <p>
                  Je suis <span className="text-bone">Mohamed Alamine Zmzm</span>, étudiant en
                  dernière année de Licence en Informatique à l'ISITCOM de Sousse, en Tunisie.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Mon parcours se situe à la rencontre de plusieurs disciplines :{" "}
                  <span className="text-bone">développement informatique</span>,{" "}
                  <span className="text-bone">création audiovisuelle</span> et{" "}
                  <span className="text-bone">entrepreneuriat</span>.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>
                  Au-delà de la programmation, j'aime concevoir, expérimenter et donner vie à des
                  idées. Mes expériences académiques, professionnelles et personnelles m'ont permis
                  de développer une approche polyvalente, orientée vers la résolution de problèmes
                  et la réalisation de projets concrets.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <dl className="mt-10 grid max-w-md grid-cols-2 gap-y-5 border-t border-white/[0.08] pt-6">
                <div>
                  <dt className="label">Formation</dt>
                  <dd className="mt-1.5 text-[13px] text-bone">Licence Informatique</dd>
                </div>
                <div>
                  <dt className="label">Université</dt>
                  <dd className="mt-1.5 text-[13px] text-bone">ISITCOM Sousse</dd>
                </div>
                <div>
                  <dt className="label">Basé à</dt>
                  <dd className="mt-1.5 text-[13px] text-bone">Sousse, Tunisie</dd>
                </div>
                <div>
                  <dt className="label">Ouverture</dt>
                  <dd className="mt-1.5 text-[13px] text-bone">France · Europe · Remote</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* three dimensions */}
          <div className="lg:pt-16">
            <div className="mb-5 flex items-center justify-between">
              <p className="label">Trois dimensions, une même trajectoire</p>
              <p className="hidden font-mono text-[10px] tracking-[0.2em] text-muted/60 sm:block">
                01 — 03
              </p>
            </div>

            <div className="space-y-3">
              {dimensions.map((dim, i) => {
                const isActive = active === i;
                return (
                  <Reveal key={dim.title} delay={i * 0.08}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-expanded={isActive}
                      className={`group relative block w-full overflow-hidden border px-5 py-5 text-left transition-all duration-500 md:px-7 md:py-6 ${
                        isActive
                          ? "border-white/20 bg-white/[0.045]"
                          : "border-white/[0.07] bg-white/[0.012] hover:border-white/15"
                      }`}
                    >
                      <span
                        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/70 to-transparent transition-opacity duration-500"
                        style={{ opacity: isActive ? 1 : 0 }}
                      />
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`font-mono text-[10px] tracking-[0.24em] transition-colors ${
                              isActive ? "text-electric" : "text-muted/50"
                            }`}
                          >
                            {dim.index}
                          </span>
                          <h3 className="display text-[1.55rem] uppercase tracking-[-0.01em] text-bone md:text-[1.85rem]">
                            {dim.title}
                          </h3>
                        </div>
                        <span
                          className={`mt-1.5 h-[7px] w-[7px] shrink-0 rounded-full transition-all duration-500 ${
                            isActive ? "scale-100 bg-electric" : "scale-75 bg-white/20"
                          }`}
                        />
                      </div>

                      <p className="mt-2 pl-[34px] text-[12.5px] leading-relaxed text-muted">
                        {dim.short}
                      </p>

                      <div
                        className="grid transition-all duration-500 ease-out"
                        style={{
                          gridTemplateRows: isActive ? "1fr" : "0fr",
                          opacity: isActive ? 1 : 0,
                        }}
                      >
                        <div className="overflow-hidden">
                          <p className="pl-[34px] pr-2 pt-3 text-[13px] leading-[1.8] text-muted/90">
                            {dim.body}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2 pl-[34px]">
                            {dim.tags.map((tag) => (
                              <span
                                key={tag}
                                className="border border-white/10 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-bone/70"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.3}>
              <p className="mt-6 border-l border-white/10 pl-4 text-[12px] leading-relaxed text-muted/60">
                Trois disciplines qui se répondent : la technique structure l'idée, la création lui
                donne une forme, l'entrepreneuriat lui trouve un usage.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
