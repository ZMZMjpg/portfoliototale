import { Reveal, Scrim, Section, SectionHeader } from "../components/ui";
import { metrics } from "../data/content";
import { useCountUp, useInView } from "../lib/use-in-view";
import { Star } from "lucide-react";

function Metric({
  value,
  prefix,
  suffix,
  label,
  detail,
  inView,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  inView: boolean;
}) {
  const count = useCountUp(value, 1700, inView);
  const display = value < 10 ? count.toFixed(0) : Math.round(count).toString();

  return (
    <div className="group relative flex flex-col justify-between px-1 py-1">
      <div className="font-display text-[clamp(3rem,7vw,5.6rem)] font-medium leading-[0.9] tracking-[-0.04em] text-bone">
        {prefix}
        <span className="tabular-nums">{display}</span>
        <span className="text-muted">{suffix}</span>
      </div>
      <div className="mt-5">
        <p className="text-[13px] uppercase tracking-[0.14em] text-bone/80">{label}</p>
        <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted/60">
          {detail}
        </p>
      </div>
    </div>
  );
}

export default function Metrics() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);

  return (
    <Section id="chiffres" stage={2} label="Chiffres clés" className="py-24 md:py-32">
      <Scrim variant="left" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <SectionHeader
            index="03"
            label="Chiffres clés"
            title={
              <>
                Un travail mesuré
                <br />
                <span className="text-muted">par les résultats.</span>
              </>
            }
            intro="Des chiffres issus d'une pratique réelle : la production audiovisuelle en freelance, la formation académique et les projets développés."
          />

          <div ref={ref} className="lg:pt-4">
            <div className="grid grid-cols-2 gap-x-8 gap-y-12 border-t border-white/[0.08] pt-10 md:grid-cols-4 md:gap-x-6">
              {metrics.map((m, i) => (
                <Reveal key={m.label} delay={i * 0.08}>
                  <Metric
                    value={m.value}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    label={m.label}
                    detail={m.detail}
                    inView={inView}
                  />
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center border border-electric/30 bg-electric/[0.08]">
                    <Star size={13} strokeWidth={1.4} className="text-electric" />
                  </span>
                  <div>
                    <p className="text-[13px] text-bone">Statut Top Rated</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted/60">
                      Upwork · Freelance
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric/70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-electric" />
                  </span>
                  100 % de satisfaction client
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
