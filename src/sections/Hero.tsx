import { useEffect, useRef } from "react";
import { gsap } from "../lib/motion";
import { profile } from "../data/content";
import { scrollToSection } from "../lib/motion";

const LINES = ["Mohamed", "Alamine", "Zmzm"];

export default function Hero({ start }: { start: boolean }) {
  const root = useRef<HTMLElement>(null);
  const played = useRef(false);

  useEffect(() => {
    if (!start || played.current || !root.current) return;
    played.current = true;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-hero-line]", { yPercent: 0, opacity: 1 });
        gsap.set("[data-hero-fade]", { opacity: 1, y: 0 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(
        "[data-hero-line]",
        { yPercent: 112, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.5, stagger: 0.11 },
      )
        .fromTo(
          "[data-hero-fade]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1.1, stagger: 0.12 },
          "-=1.05",
        )
        .fromTo(
          "[data-hero-rule]",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.4, transformOrigin: "left center" },
          "-=1.1",
        );
    }, root);

    return () => context.revert();
  }, [start]);

  return (
    <section
      ref={root}
      id="accueil"
      data-stage={0}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-7 pt-[86px] md:pb-8 md:pt-24"
    >
      {/* top meta */}
      <div className="mx-auto flex w-full max-w-[1600px] items-start justify-between px-5 md:px-10">
        <p data-hero-fade className="label max-w-[10rem] leading-[1.9] opacity-0">
          Portfolio personnel
          <br />
          Édition 2026
        </p>
        <p data-hero-fade className="label hidden text-right leading-[1.9] opacity-0 sm:block">
          Sousse, Tunisie
          <br />
          FR — 2026
        </p>
      </div>

      {/* name */}
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center px-5 md:px-10">
        <div className="relative isolate">
          <div
            className="pointer-events-none absolute inset-x-[-12%] inset-y-[-18%] -z-10"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(62% 54% at 50% 48%, rgba(8,8,8,0.82) 0%, rgba(8,8,8,0.52) 52%, rgba(8,8,8,0) 78%)",
            }}
          />

          <h1 className="display text-center text-[clamp(2.7rem,11.6vw,9.2rem)] uppercase">
            {LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span
                  data-hero-line
                  className={`block will-change-transform ${
                    i === 1 ? "text-outline" : "text-bone"
                  }`}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div
            data-hero-rule
            className="mx-auto mt-6 h-px w-full max-w-4xl bg-gradient-to-r from-transparent via-white/25 to-transparent md:mt-8"
          />

          <div className="mx-auto mt-7 flex max-w-3xl flex-col items-center text-center md:mt-8">
            <div data-hero-fade className="mb-4 flex items-center justify-center gap-3 opacity-0">
              <span className="h-1 w-1 rounded-full bg-electric" />
              <span className="label text-bone/70">
                Développeur · Monteur vidéo · Entrepreneur
              </span>
            </div>
            <p
              data-hero-fade
              className="display text-[clamp(1.05rem,2.4vw,1.6rem)] leading-snug text-bone opacity-0"
            >
              « Entre technologie, créativité et innovation. »
            </p>
            <p
              data-hero-fade
              className="mt-4 max-w-xl text-[13.5px] leading-relaxed text-muted opacity-0 md:text-[14.5px]"
            >
              {profile.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* bottom row */}
      <div className="mx-auto flex w-full max-w-[1600px] items-end justify-between px-5 md:px-10">
        <div data-hero-fade className="opacity-0">
          <button
            onClick={() => scrollToSection("a-propos")}
            className="group flex items-center gap-3"
            aria-label="Défiler vers la section À propos"
          >
            <span className="relative flex h-10 w-[26px] items-start justify-center rounded-full border border-white/20 pt-1.5">
              <span className="block h-1.5 w-1.5 animate-bounce rounded-full bg-bone [animation-duration:2s]" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted transition-colors group-hover:text-bone">
              Défiler
            </span>
          </button>
        </div>

        <p
          data-hero-fade
          className="hidden max-w-[15rem] text-right text-[11px] leading-relaxed text-muted/70 opacity-0 md:block"
        >
          Bougez la souris : la sculpture réagit à votre présence.
        </p>
      </div>
    </section>
  );
}
