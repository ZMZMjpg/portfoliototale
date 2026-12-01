import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import ProjectArt from "./ProjectArt";
import type { Project } from "../data/content";
import { getLenis } from "../lib/motion";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    panel.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <button
            className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-md"
            onClick={onClose}
            aria-label="Fermer la fiche projet"
            tabIndex={-1}
          />

          <motion.div
            ref={panel}
            tabIndex={-1}
            initial={{ y: 40, opacity: 0, scale: 0.99 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.995 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="panel relative z-10 max-h-[92svh] w-full max-w-3xl overflow-y-auto outline-none"
          >
            <div className="flex items-start justify-between gap-6 border-b border-white/[0.07] px-5 py-5 md:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-electric">
                    {project.index}
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/70">
                    {project.category}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="display mt-2 text-[1.8rem] text-bone md:text-[2.2rem]"
                >
                  {project.title}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/12 text-muted transition-colors hover:border-white/30 hover:text-bone"
                aria-label="Fermer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-white/[0.07]">
              <ProjectArt variant={project.art} />
            </div>

            <div className="px-5 py-6 md:px-8 md:py-8">
              <p className="text-[14px] leading-[1.85] text-bone/85 md:text-[15px]">
                {project.description}
              </p>

              <dl className="mt-8 grid gap-6 border-t border-white/[0.07] pt-6 sm:grid-cols-2">
                <div>
                  <dt className="label">Contribution personnelle</dt>
                  <dd className="mt-2 text-[13px] leading-[1.8] text-muted">
                    {project.contribution}
                  </dd>
                </div>
                <div>
                  <dt className="label">Statut</dt>
                  <dd className="mt-2 text-[13px] text-muted">
                    {project.status}
                    <span className="mt-3 block font-mono text-[10px] uppercase tracking-[0.16em] text-muted/50">
                      {project.year}
                    </span>
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="label">Technologies & approches</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="border border-white/10 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-bone/70"
                      >
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              {project.link && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group mt-8 inline-flex items-center gap-3 border border-white/15 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bone transition-colors hover:border-white/35 hover:bg-white/[0.04]"
                >
                  {project.link.label}
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.6}
                    className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
