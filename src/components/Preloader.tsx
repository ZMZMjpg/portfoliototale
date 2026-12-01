import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(false);
      onDone();
      return;
    }

    const duration = 1500;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onDone();
        }, 260);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-ink px-6 py-8 md:px-10 md:py-10"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-lg font-semibold tracking-tight text-bone">MZ</span>
              <span className="mb-[3px] h-[5px] w-[5px] rounded-full bg-electric" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
              Chargement
            </span>
          </div>

          <div className="mx-auto w-full max-w-2xl text-center">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="label mb-4"
            >
              Portfolio — 2026
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="display text-[clamp(2rem,6vw,4rem)] text-bone"
            >
              Mohamed Alamine Zmzm
            </motion.h1>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.24em] text-muted">
              Entre technologie, créativité et innovation
            </p>
          </div>

          <div>
            <div className="h-px w-full overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-bone"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2, ease: "linear" }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.24em] text-muted">
              <span>MZ — 2026</span>
              <span>{String(progress).padStart(3, "0")}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
