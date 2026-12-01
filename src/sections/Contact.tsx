import { useState, type FormEvent } from "react";
import { ArrowUp, Mail, Phone, Send } from "lucide-react";
import BrandIcon from "../components/BrandIcon";
import { Reveal, Scrim } from "../components/ui";
import { links, profile } from "../data/content";
import { scrollToTop } from "../lib/motion";

type Status = "idle" | "sending" | "success" | "error";

const CHANNELS = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Téléphone", value: profile.phone, href: `tel:${profile.phoneHref}`, icon: Phone },
  { label: "LinkedIn", value: "/in/mohamedzm", href: links.linkedin, icon: "linkedin" as const },
  { label: "GitHub", value: "/ZMZMjpg", href: links.github, icon: "github" as const },
  { label: "Portfolio", value: "pulse-black-six.vercel.app", href: links.vyral, icon: ArrowUp },
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          subject: data.get("subject"),
          message: data.get("message"),
          company: data.get("company"),
        }),
      });

      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (response.ok && result.ok) {
        setStatus("success");
        setFeedback("Message envoyé. Merci — je vous réponds rapidement.");
        form.reset();
      } else {
        setStatus("error");
        setFeedback(
          result.error ??
            "L'envoi n'a pas abouti. Vous pouvez m'écrire directement à " + profile.email,
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Connexion impossible au service d'envoi. Vous pouvez m'écrire directement à " +
          profile.email,
      );
    }
  };

  return (
    <section
      id="contact"
      data-stage={8}
      aria-label="Contact"
      className="relative overflow-hidden pb-0 pt-24 md:pt-36"
    >
      <Scrim variant="left" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 md:px-10">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] tracking-[0.28em] text-electric">12</span>
          <span className="h-px w-8 bg-white/20" />
          <span className="label">Contact</span>
        </div>

        <div className="mt-8 grid gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20">
          <div>
            <Reveal y={18}>
              <h2 className="display text-[clamp(2rem,5vw,3.9rem)] text-bone">
                Une idée, un projet,
                <br />
                une opportunité ?
                <br />
                <span className="text-outline">Parlons-en.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <a
                href={`mailto:${profile.email}`}
                className="link-underline group mt-10 inline-flex items-center gap-3 text-[clamp(1rem,2.2vw,1.5rem)] text-bone"
              >
                {profile.email}
                <Mail size={17} strokeWidth={1.4} className="text-electric" />
              </a>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-3 bg-bone px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink transition-opacity duration-300 hover:opacity-85"
                >
                  Envoyer un email
                  <ArrowUp size={13} className="rotate-45" strokeWidth={1.8} />
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-3 border border-white/15 px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-bone transition-colors hover:border-white/35 hover:bg-white/[0.04]"
                >
                  LinkedIn
                </a>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-3 border border-white/15 px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-bone transition-colors hover:border-white/35 hover:bg-white/[0.04]"
                >
                  GitHub
                </a>
                <a
                  href="/cv.html"
                  target="_blank"
                  rel="noreferrer noopener"
                  title="Version imprimable, enregistrable en PDF"
                  className="inline-flex items-center gap-3 border border-white/15 px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-bone transition-colors hover:border-white/35 hover:bg-white/[0.04]"
                >
                  Télécharger le CV
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="mt-12 divide-y divide-white/[0.07] border-t border-white/[0.07]">
                {CHANNELS.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    {...(channel.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer noopener" }
                      : {})}
                    className="group flex items-center justify-between gap-4 py-3.5"
                  >
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted/50">
                      {channel.label}
                    </dt>
                    <dd className="flex items-center gap-2.5 text-[12.5px] text-bone/80 transition-colors group-hover:text-bone">
                      {channel.value}
                      {typeof channel.icon === "string" ? (
                        <BrandIcon
                          name={channel.icon}
                          size={12}
                          className="text-muted/50 transition-transform duration-500 group-hover:-translate-y-0.5"
                        />
                      ) : (
                        <channel.icon
                          size={12}
                          strokeWidth={1.5}
                          className="text-muted/50 transition-transform duration-500 group-hover:-translate-y-0.5"
                        />
                      )}
                    </dd>
                  </a>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* form */}
          <Reveal delay={0.1}>
            <div className="panel p-6 md:p-8">
              <div className="flex items-center justify-between">
                <p className="label">Écrire un message</p>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/40">
                  Réponse sous 48 h
                </span>
              </div>

              <form onSubmit={onSubmit} className="mt-7 space-y-6" noValidate={false}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="label">Nom</span>
                    <input
                      required
                      name="name"
                      type="text"
                      autoComplete="name"
                      minLength={2}
                      maxLength={80}
                      placeholder="Votre nom"
                      className="mt-2 w-full border-b border-white/15 bg-transparent pb-2.5 text-[14px] text-bone outline-none transition-colors placeholder:text-muted/30 focus:border-electric"
                    />
                  </label>
                  <label className="block">
                    <span className="label">Email</span>
                    <input
                      required
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={160}
                      placeholder="vous@exemple.com"
                      className="mt-2 w-full border-b border-white/15 bg-transparent pb-2.5 text-[14px] text-bone outline-none transition-colors placeholder:text-muted/30 focus:border-electric"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="label">Sujet</span>
                  <input
                    name="subject"
                    type="text"
                    maxLength={120}
                    placeholder="Collaboration, mission, question…"
                    className="mt-2 w-full border-b border-white/15 bg-transparent pb-2.5 text-[14px] text-bone outline-none transition-colors placeholder:text-muted/30 focus:border-electric"
                  />
                </label>

                <label className="block">
                  <span className="label">Message</span>
                  <textarea
                    required
                    name="message"
                    rows={5}
                    minLength={10}
                    maxLength={5000}
                    placeholder="Décrivez votre projet ou votre demande."
                    className="mt-2 w-full resize-none border-b border-white/15 bg-transparent pb-2.5 text-[14px] leading-relaxed text-bone outline-none transition-colors placeholder:text-muted/30 focus:border-electric"
                  />
                </label>

                {/* honeypot */}
                <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  <label>
                    Société
                    <input name="company" type="text" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group inline-flex items-center gap-3 bg-bone px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink transition-opacity duration-300 hover:opacity-85 disabled:cursor-wait disabled:opacity-60"
                  >
                    {status === "sending" ? "Envoi en cours" : "Envoyer le message"}
                    <Send
                      size={13}
                      strokeWidth={1.8}
                      className="transition-transform duration-500 group-hover:translate-x-0.5"
                    />
                  </button>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/40">
                    Données utilisées uniquement pour vous répondre
                  </p>
                </div>

                <div aria-live="polite" role="status">
                  {feedback && (
                    <p
                      className={`border-l-2 py-2 pl-3 text-[12.5px] leading-relaxed ${
                        status === "success"
                          ? "border-emerald-400/60 text-emerald-200/90"
                          : "border-red-400/60 text-red-200/90"
                      }`}
                    >
                      {feedback}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </Reveal>
        </div>

        {/* footer */}
        <footer className="mt-24 border-t border-white/[0.08] pb-8 pt-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[19px] font-semibold tracking-[-0.02em] text-bone">
                  MZ
                </span>
                <span className="mb-[4px] h-[5px] w-[5px] rounded-full bg-electric" />
              </div>
              <p className="mt-3 max-w-xs text-[12px] leading-relaxed text-muted/60">
                Mohamed Alamine Zmzm — entre technologie, créativité et innovation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <a
                href={links.upwork}
                target="_blank"
                rel="noreferrer noopener"
                className="link-underline font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/60 hover:text-bone"
              >
                Upwork
              </a>
              <a
                href={links.vyral}
                target="_blank"
                rel="noreferrer noopener"
                className="link-underline font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/60 hover:text-bone"
              >
                VYRAL
              </a>
              <button
                onClick={scrollToTop}
                className="group inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/60 transition-colors hover:text-bone"
              >
                Haut de page
                <ArrowUp
                  size={11}
                  className="transition-transform duration-500 group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-white/[0.06] pt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/35 sm:flex-row sm:justify-between">
            <span>© {new Date().getFullYear()} Mohamed Alamine Zmzm</span>
            <span>Conçu et développé en Tunisie</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
