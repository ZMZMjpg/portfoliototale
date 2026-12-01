import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Preloader from "./components/Preloader";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Metrics from "./sections/Metrics";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Ventures from "./sections/Ventures";
import Disciplines from "./sections/Disciplines";
import LanguagesFormation from "./sections/LanguagesFormation";
import Vision from "./sections/Vision";
import Contact from "./sections/Contact";
import { initSmoothScroll, ScrollTrigger, usePrefersReducedMotion } from "./lib/motion";
import { sceneState } from "./lib/scene-state";

const Scene = lazy(() => import("./three/Scene"));

export default function App() {
  const reduced = usePrefersReducedMotion();
  const [introDone, setIntroDone] = useState(false);
  const onIntroDone = useCallback(() => setIntroDone(true), []);

  /* smooth scrolling + ScrollTrigger sync */
  useEffect(() => initSmoothScroll(reduced), [reduced]);

  /* drive the WebGL stage from the section owning the viewport */
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"));
    if (!sections.length) return;

    let frame = 0;
    const compute = () => {
      frame = 0;
      const mid = window.innerHeight * 0.45;
      let target = sceneState.stageTarget;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= mid && rect.bottom > mid) {
          target = Number(section.dataset.stage ?? 0);
          break;
        }
      }
      sceneState.stageTarget = target;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /* layout settles after the intro curtain lifts */
  useEffect(() => {
    if (!introDone) return;
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 320);
    return () => window.clearTimeout(id);
  }, [introDone]);

  return (
    <div className="relative min-h-screen bg-ink text-bone">
      <Suspense fallback={null}>
        <Scene />
      </Suspense>

      {/* cinematic vignette between the 3D layer and the content */}
      <div
        className="pointer-events-none fixed inset-0 z-[1]"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(115% 85% at 50% 45%, rgba(8,8,8,0) 32%, rgba(8,8,8,0.55) 72%, rgba(5,5,5,0.92) 100%)",
        }}
      />
      <div
        className="grain-overlay pointer-events-none fixed inset-0 z-[2] opacity-[0.035] mix-blend-overlay"
        aria-hidden="true"
      />

      <Cursor />
      <Preloader onDone={onIntroDone} />
      <Nav />

      <main className="relative z-10">
        <Hero start={introDone} />
        <About />
        <Metrics />
        <Skills />
        <Experience />
        <Projects />
        <Ventures />
        <Disciplines />
        <LanguagesFormation />
        <Vision />
        <Contact />
      </main>
    </div>
  );
}
