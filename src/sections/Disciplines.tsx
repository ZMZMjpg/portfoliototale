import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal, Scrim, Section, SectionHeader } from "../components/ui";
import { disciplines } from "../data/content";

export default function Disciplines() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <Section id="disciplines" stage={7} label="Qualités humaines et activités" className="py-24 md:py-36">
      <Scrim variant="full" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            index="08"
            label="Qualités humaines & activités"
            title={
              <>
                Les expériences qui façonnent
                <br />
                <span className="text-muted">ma manière de travailler.</span>
              </>
            }
          />
          <p className="max-w-sm text-[13px] leading-relaxed text-muted md:text-right">
            Plutôt qu'une liste de qualités, voici ce qui les produit. Chaque activité a construit
            une partie de ma façon de travailler.
          </p>
        </div>

        <div className="mt-14 grid gap-4 border-t border-white/[0.08] pt-10 md:grid-cols-2 md:gap-5">
          {disciplines.map((item, i) => {
            const isOpen = open === item.index;
            const wide = i === disciplines.length - 1;
            return (
              <Reveal
                key={item.index}
                delay={(i % 2) * 0.06}
                className={wide ? "md:col-span-2" : ""}
              >
                <article
                  className={`group relative h-full overflow-hidden border border-white/[0.08] transition-colors duration-500 hover:border-white/[0.18] ${
                    wide ? "md:flex md:items-stretch" : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      wide ? "h-56 md:h-auto md:w-1/2" : "h-52"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover opacity-70 grayscale-[0.55] transition-all duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05] group-hover:opacity-90 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/25 to-transparent" />
                    <span className="absolute left-4 top-4 font-mono text-[10px] tracking-[0.22em] text-bone/60">
                      {item.index}
                    </span>
                  </div>

                  <div className={`relative flex flex-col p-5 md:p-6 ${wide ? "md:w-1/2 md:justify-center" : ""}`}>
                    <h3 className="display text-[1.35rem] text-bone md:text-[1.55rem]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-electric/80">
                      {item.verb}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.qualities.map((q) => (
                        <span
                          key={q}
                          className="border border-white/[0.09] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-bone/60"
                        >
                          {q}
                        </span>
                      ))}
                    </div>

                    <div
                      className="grid transition-all duration-500 ease-out"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <div className="overflow-hidden">
                        <p className="pt-3 text-[12.5px] leading-[1.8] text-muted">{item.note}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : item.index)}
                      aria-expanded={isOpen}
                      className="mt-4 inline-flex items-center gap-2 self-start font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-bone"
                    >
                      <span
                        className="flex h-5 w-5 items-center justify-center border border-white/12 transition-transform duration-500"
                        style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                        aria-hidden="true"
                      >
                        <Plus size={10} />
                      </span>
                      {isOpen ? "Réduire" : "Ce que j'en retire"}
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
