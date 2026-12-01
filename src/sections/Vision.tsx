import { Reveal, Scrim, Section } from "../components/ui";

export default function Vision() {
  return (
    <Section id="vision" stage={8} label="Vision professionnelle" className="relative py-28 md:py-40">
      <Scrim variant="center" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 md:px-10">
        <div className="relative mx-auto max-w-4xl">
          <div className="absolute -left-5 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-white/12 to-transparent md:block" />

          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] tracking-[0.28em] text-electric">11</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="label">Vision professionnelle</span>
          </div>

          <Reveal y={18}>
            <h2 className="display mt-8 text-[clamp(2rem,5.4vw,4.2rem)] text-bone">
              Toujours apprendre.
              <br />
              <span className="text-outline">Toujours construire.</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 border-t border-white/[0.08] pt-8 md:grid-cols-2 md:gap-12">
            <Reveal delay={0.05}>
              <p className="text-[13.5px] leading-[1.9] text-muted md:text-[14.5px]">
                Mon objectif est de développer une expertise solide dans les domaines du{" "}
                <span className="text-bone">développement informatique</span> et du{" "}
                <span className="text-bone">DevOps</span>, avec l'ambition de collaborer à distance
                avec des entreprises européennes.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-[13.5px] leading-[1.9] text-muted md:text-[14.5px]">
                Je souhaite continuer à apprendre, relever des défis techniques, participer à des
                projets innovants et développer parallèlement mes propres initiatives
                entrepreneuriales.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.18}>
            <p className="mt-8 max-w-2xl text-[13px] leading-[1.9] text-muted/70">
              Je considère chaque expérience comme une occasion d'apprendre, d'expérimenter et de
              progresser.
            </p>
          </Reveal>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/[0.08] pt-6">
            {[
              "Développement web",
              "DevOps & infrastructure",
              "Création audiovisuelle",
              "Produit & entrepreneuriat",
            ].map((item) => (
              <span
                key={item}
                className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/60"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
