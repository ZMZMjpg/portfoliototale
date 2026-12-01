import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useTilt } from "../lib/use-in-view";

/* -------------------------------------------------------------------- reveal */

export function Reveal({
  children,
  delay = 0,
  y = 26,
  className = "",
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------- section header */

export function SectionHeader({
  index,
  label,
  title,
  intro,
  align = "left",
  className = "",
}: {
  index: string;
  label: string;
  title?: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      <div
        className={`flex items-center gap-4 ${align === "center" ? "justify-center" : ""}`}
      >
        <span className="font-mono text-[10px] tracking-[0.28em] text-electric">{index}</span>
        <span className="h-px w-8 bg-white/20" />
        <span className="label">{label}</span>
      </div>
      {title && (
        <h2 className="display mt-7 text-[clamp(1.9rem,4.6vw,3.6rem)] text-bone">{title}</h2>
      )}
      {intro && (
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">{intro}</p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------- tilt */

/**
 * Wraps content in a subtle pointer-driven 3D tilt surface.
 * Purely CSS 3D; used for cards on top of the real WebGL scene.
 */
export function Tilt({
  children,
  className = "",
  strength = 6,
  style,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
  style?: React.CSSProperties;
}) {
  const ref = useTilt(strength);

  return (
    <div
      ref={ref}
      className={`tilt-surface ${className}`}
      style={
        {
          transformStyle: "preserve-3d",
          transition: "transform .45s cubic-bezier(.16,1,.3,1)",
          transform: "perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
          ...style,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ buttons */

export function ArrowLink({
  href,
  children,
  className = "",
  external = true,
  onClick,
}: {
  href?: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
  onClick?: () => void;
}) {
  const content = (
    <>
      <span className="relative z-10">{children}</span>
      <ArrowUpRight
        size={15}
        strokeWidth={1.5}
        className="relative z-10 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </>
  );

  const cls = `group inline-flex items-center gap-3 border border-white/12 px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-bone transition-colors duration-500 hover:border-white/35 hover:bg-white/[0.04] ${className}`;

  if (onClick) {
    return (
      <button onClick={onClick} className={cls} type="button">
        {content}
      </button>
    );
  }

  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      {content}
    </a>
  );
}

/* --------------------------------------------------------------------- scrim */

const SCRIMS = {
  left: {
    desktop:
      "linear-gradient(90deg, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.82) 28%, rgba(8,8,8,0.34) 58%, rgba(8,8,8,0) 88%)",
    mobile:
      "linear-gradient(180deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.62) 38%, rgba(8,8,8,0.86) 100%)",
  },
  right: {
    desktop:
      "linear-gradient(270deg, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.82) 28%, rgba(8,8,8,0.34) 58%, rgba(8,8,8,0) 88%)",
    mobile:
      "linear-gradient(180deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.62) 38%, rgba(8,8,8,0.86) 100%)",
  },
  center: {
    desktop:
      "radial-gradient(58% 62% at 50% 46%, rgba(8,8,8,0.9) 0%, rgba(8,8,8,0.62) 48%, rgba(8,8,8,0) 80%)",
    mobile:
      "linear-gradient(180deg, rgba(8,8,8,0.9) 0%, rgba(8,8,8,0.55) 40%, rgba(8,8,8,0.85) 100%)",
  },
  full: {
    desktop:
      "linear-gradient(180deg, rgba(8,8,8,0.94) 0%, rgba(8,8,8,0.82) 32%, rgba(8,8,8,0.86) 70%, rgba(8,8,8,0.96) 100%)",
    mobile:
      "linear-gradient(180deg, rgba(8,8,8,0.94) 0%, rgba(8,8,8,0.84) 40%, rgba(8,8,8,0.92) 100%)",
  },
} as const;

/**
 * Darkens the WebGL layer behind dense content without hiding it entirely.
 * Sections alternate direction so the sculpture keeps breathing at the edges.
 */
export function Scrim({ variant = "left" }: { variant?: keyof typeof SCRIMS }) {
  const { desktop, mobile } = SCRIMS[variant];
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      <div className="h-full w-full md:hidden" style={{ backgroundImage: mobile }} />
      <div className="hidden h-full w-full md:block" style={{ backgroundImage: desktop }} />
    </div>
  );
}

/* ------------------------------------------------------------------ divider */

export function Rule({ className = "" }: { className?: string }) {
  return <div className={`hairline ${className}`} />;
}

/* --------------------------------------------------------------- section shell */

export function Section({
  id,
  stage,
  children,
  className = "",
  label,
}: {
  id: string;
  stage: number;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <section
      id={id}
      data-stage={stage}
      aria-label={label}
      className={`relative w-full ${className}`}
    >
      {children}
    </section>
  );
}
