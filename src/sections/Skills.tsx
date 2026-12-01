import { useState } from "react";
import { Scrim, Section, SectionHeader } from "../components/ui";
import { skillCategories } from "../data/content";

export default function Skills() {
  const [activeKey, setActiveKey] = useState(skillCategories[0].key);
  const active = skillCategories.find((c) => c.key === activeKey) ?? skillCategories[0];

  return (
    <Section id="competences" stage={3} label="Compétences" className="py-24 md:py-36">
      <Scrim variant="full" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            index="04"
            label="Compétences"
            title={
              <>
                Un ensemble de compétences
                <br />
                <span className="text-muted">complémentaires.</span>
              </>
            }
          />
          <p className="max-w-sm text-[13px] leading-relaxed text-muted md:text-right">
            Quatre familles de compétences qui s'alimentent mutuellement. Écrire du code,
            l'exploiter, le montrer, puis le présenter.
          </p>
        </div>

        <div className="mt-14 grid gap-12 border-t border-white/[0.08] pt-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)] lg:gap-20">
          {/* categories */}
          <div>
            <ul className="space-y-1" role="tablist" aria-label="Catégories de compétences">
              {skillCategories.map((cat) => {
                const isActive = cat.key === activeKey;
                return (
                  <li key={cat.key}>
                    <button
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`skills-panel-${cat.key}`}
                      id={`skills-tab-${cat.key}`}
                      onClick={() => setActiveKey(cat.key)}
                      className="group flex w-full items-center justify-between gap-4 border-b border-white/[0.07] py-5 text-left transition-colors"
                    >
                      <span className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-[10px] tracking-[0.22em] transition-colors ${
                            isActive ? "text-electric" : "text-muted/40"
                          }`}
                        >
                          {cat.index}
                        </span>
                        <span
                          className={`text-[15px] transition-colors md:text-[17px] ${
                            isActive ? "text-bone" : "text-muted group-hover:text-bone/80"
                          }`}
                        >
                          {cat.title}
                        </span>
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[10px] text-muted/40">
                          {String(cat.skills.length).padStart(2, "0")}
                        </span>
                        <span
                          className={`h-px transition-all duration-500 ${
                            isActive ? "w-8 bg-electric" : "w-3 bg-white/15 group-hover:w-6"
                          }`}
                        />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 max-w-xs font-mono text-[10px] leading-relaxed tracking-[0.14em] text-muted/40">
              NIVEAUX INDIQUÉS SANS EXAGÉRATION — INTERMÉDIAIRE / DÉBUTANT UNIQUEMENT LÀ OÙ ILS SONT
              PERTINENTS.
            </p>
          </div>

          {/* panel */}
          <div
            role="tabpanel"
            id={`skills-panel-${active.key}`}
            aria-labelledby={`skills-tab-${active.key}`}
            className="relative"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="label text-electric">{active.index} / Catégorie</p>
                <h3 className="display mt-3 text-[clamp(1.5rem,3vw,2.3rem)] text-bone">
                  {active.title}
                </h3>
                <p className="mt-2 max-w-md text-[13px] text-muted">{active.subtitle}</p>
              </div>
            </div>

            <ul key={active.key} className="mt-8 divide-y divide-white/[0.06]">
              {active.skills.map((skill, i) => (
                <li
                  key={skill.name}
                  className="group flex items-center justify-between gap-4 py-3.5 transition-colors duration-300 hover:bg-white/[0.025]"
                  style={{
                    animation: `fadeUp .6s cubic-bezier(.16,1,.3,1) both`,
                    animationDelay: `${i * 35}ms`,
                  }}
                >
                  <span className="flex items-center gap-4">
                    <span className="font-mono text-[9px] tracking-[0.2em] text-muted/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[14px] text-bone/90 transition-transform duration-500 group-hover:translate-x-1 md:text-[15px]">
                      {skill.name}
                    </span>
                  </span>
                  <span className="flex items-center gap-2.5">
                    {skill.level && (
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/70">
                        {skill.level}
                      </span>
                    )}
                    <span
                      className={`h-1 w-1 rounded-full ${
                        skill.level === "Intermédiaire"
                          ? "bg-electric"
                          : skill.level === "Débutant"
                            ? "bg-bone/40"
                            : "bg-white/15"
                      }`}
                    />
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-px flex-1 bg-white/[0.08]" />
              <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted/40">
                {active.skills.length} compétences
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </Section>
  );
}
