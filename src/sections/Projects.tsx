import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { gsap, ScrollTrigger } from "../lib/motion";
import ProjectArt from "../components/ProjectArt";
import ProjectModal from "../components/ProjectModal";
import { projects, type Project } from "../data/content";
import { useTilt } from "../lib/use-in-view";
import { Scrim } from "../components/ui";

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  const tiltRef = useTilt(5);

  return (
    <article className="w-[80vw] shrink-0 snap-center sm:w-[420px] lg:w-[400px]">
      <div ref={tiltRef}>
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="group block w-full text-left"
          aria-label={`Voir le détail du projet ${project.title}`}
        >
          <div className="relative aspect-[4/3] overflow-hidden border border-white/[0.09] bg-charcoal">
            <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]">
              <ProjectArt variant={project.art} />
            </div>
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-bone">
                <MoveHorizontal size={12} />
                Ouvrir la fiche
              </div>
            </div>
            <span className="absolute left-4 top-4 font-mono text-[10px] tracking-[0.22em] text-bone/50">
              {project.index}
            </span>
          </div>

          <div className="mt-5 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-electric/90">
                {project.category}
              </p>
              <h3 className="display mt-2 text-[1.4rem] text-bone transition-colors duration-300 group-hover:text-white md:text-[1.6rem]">
                {project.title}
              </h3>
            </div>
            <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-white/12 text-muted transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-white/30 group-hover:text-bone">
              <ArrowUpRight size={13} strokeWidth={1.6} />
            </span>
          </div>

          <p className="mt-3 max-w-[95%] text-[12.5px] leading-relaxed text-muted line-clamp-2">
            {project.pitch}
          </p>

          <div className="mt-4 flex items-center gap-3">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted/50">
              {project.status}
            </span>
          </div>
        </button>
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Project | null>(null);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
      });

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${distance() + window.innerHeight * 0.6}`,
        pin: true,
        scrub: 0.7,
        anticipatePin: 1,
        animation: tween,
        invalidateOnRefresh: true,
      });

      return () => {
        trigger.kill();
        tween.kill();
        gsap.set(track, { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        id="projets"
        data-stage={5}
        aria-label="Projets"
        className="relative py-24 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden lg:py-0"
      >
        <Scrim variant="full" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 md:px-10 lg:mb-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10px] tracking-[0.28em] text-electric">06</span>
                <span className="h-px w-8 bg-white/20" />
                <span className="label">Projets sélectionnés</span>
              </div>
              <h2 className="display mt-6 text-[clamp(1.9rem,4.6vw,3.4rem)] text-bone">
                Neuf projets,
                <span className="text-muted"> neuf façons de résoudre.</span>
              </h2>
            </div>
            <div className="flex items-center gap-3 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/60">
              <MoveHorizontal size={13} className="hidden lg:block" />
              <span className="hidden lg:block">Défilement horizontal</span>
              <span className="lg:hidden">Glissez latéralement</span>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar relative z-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 md:px-10 lg:w-max lg:gap-8 lg:overflow-visible lg:px-10"
        >
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} onOpen={setActive} />
          ))}

          <div className="flex w-[70vw] shrink-0 items-center sm:w-[300px] lg:w-[320px]">
            <div className="border-l border-white/10 pl-6">
              <p className="display text-[1.3rem] leading-snug text-bone">
                D'autres idées
                <br />
                <span className="text-muted">sont en cours.</span>
              </p>
              <p className="mt-3 max-w-[220px] text-[12.5px] leading-relaxed text-muted">
                Certains projets restent des concepts : ils sont présentés comme tels, sans prétendre
                être lancés.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={active} onClose={close} />
    </>
  );
}
