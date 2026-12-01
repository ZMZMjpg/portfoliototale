import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems } from "../data/content";
import { scrollToSection, scrollToTop } from "../lib/motion";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("accueil");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navItems.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToSection(id), open ? 320 : 0);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/[0.06] bg-ink/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between px-5 md:px-10">
          <button
            onClick={() => scrollToTop()}
            className="group flex items-baseline gap-1.5"
            aria-label="Retour en haut de page"
          >
            <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-bone">
              MZ
            </span>
            <span className="mb-[3px] block h-[5px] w-[5px] rounded-full bg-electric transition-transform duration-500 group-hover:scale-150" />
          </button>

          <nav aria-label="Navigation principale" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => go(item.id)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={`group relative font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                      active === item.id ? "text-bone" : "text-muted hover:text-bone"
                    }`}
                  >
                    <span className="mr-1.5 text-[9px] text-muted/50">{item.index}</span>
                    {item.label}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-px bg-electric transition-all duration-500 ${
                        active === item.id ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <span
              className="hidden items-center gap-2 border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:flex"
              title="Langue du site"
            >
              <span className="h-1 w-1 rounded-full bg-electric" />
              FR
            </span>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center border border-white/10 text-bone transition-colors hover:border-white/30 md:hidden"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ink/97 backdrop-blur-2xl md:hidden"
          >
            <div className="flex h-full flex-col justify-center px-6">
              <ul className="space-y-1">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * i + 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <button
                      onClick={() => go(item.id)}
                      className="flex w-full items-baseline justify-between border-b border-white/[0.07] py-5 text-left"
                    >
                      <span className="display text-[2rem] text-bone">{item.label}</span>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                        {item.index}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>
              <motion.a
                href="mailto:mhmdzmzm451@gmail.com"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
              >
                mhmdzmzm451@gmail.com
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
