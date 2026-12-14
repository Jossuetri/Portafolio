import { ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { TECH_STACK, PROFILE } from "../data";
import foto from "../assets/foto.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden px-6 py-16 sm:py-20 lg:min-h-[calc(100svh-4rem)] lg:py-24"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_48%,rgba(244,118,58,0.12),transparent_38%)]" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="order-1 lg:order-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface/80 px-4 py-2 text-sm text-muted">
            <span
              className={`h-2.5 w-2.5 rounded-full ${PROFILE.available ? "bg-emerald-400" : "bg-subtle"}`}
              aria-hidden="true"
            />
            {PROFILE.available
              ? "Disponible para prácticas y nuevos retos"
              : "No disponible actualmente"}
          </div>

          <h1 className="mt-7 max-w-3xl break-words text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-fg via-fg-soft to-accent-2 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          <p className="mt-5 text-lg font-semibold text-slate-200 sm:text-xl">
            {PROFILE.role}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            {PROFILE.tagline}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologías principales">
            {TECH_STACK.map((tech) => (
              <li
                key={tech.name}
                className="tech-chip rounded-full bg-surface/80 px-3.5 py-1.5 text-sm text-fg-soft"
                style={{ "--tech-color": tech.color }}
              >
                {tech.name}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-5 py-3 font-semibold text-bg shadow-lg shadow-accent/20 transition-transform hover:scale-[1.03]"
            >
              Ver proyectos <ArrowRight size={17} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface/50 px-5 py-3 font-semibold transition-colors hover:border-accent/50 hover:bg-surface"
            >
              <Mail size={17} /> Hablemos
            </a>
            <a
              href={PROFILE.cvUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface/50 px-5 py-3 font-semibold transition-colors hover:border-accent/50 hover:bg-surface"
            >
              Descargar CV <Download size={17} />
            </a>
            {PROFILE.linkedin && (
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface/50 px-5 py-3 font-semibold transition-colors hover:border-accent/50 hover:bg-surface"
              >
                LinkedIn <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </div>

        <div className="relative order-2 mx-auto aspect-square w-full max-w-[23rem] lg:order-2 lg:max-w-[29rem]">
          <div className="absolute inset-5 z-0 rounded-full bg-accent/15 blur-3xl" />
          <div className="absolute inset-[8%] z-0 rounded-full border border-accent/30" />
          <div className="absolute inset-[15%] z-0 rounded-full border border-white/10" />
          <div className="absolute left-1/2 top-1/2 z-0 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#f4763a33_0%,#12162a_68%)]" />
          <div className="absolute left-[12%] top-[26%] z-0 h-2 w-2 rounded-full bg-accent shadow-[0_0_18px_5px_#f4763a88]" />
          <div className="absolute right-[14%] top-[35%] z-0 h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_14px_4px_#7dd3fc77]" />

          <img
            src={foto}
            alt={`Retrato de ${PROFILE.name}`}
            className="absolute left-1/2 top-1/2 z-20 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 object-cover object-[center_15%] shadow-2xl shadow-black/60"
            fetchPriority="high"
          />

          <div className="absolute left-0 top-[23%] z-30 rounded-full border border-white/10 bg-bg/90 px-3 py-1.5 text-xs text-fg-soft shadow-lg backdrop-blur">
            Laravel
          </div>
          <div className="absolute right-0 top-[34%] z-30 rounded-full border border-white/10 bg-bg/90 px-3 py-1.5 text-xs text-fg-soft shadow-lg backdrop-blur">
            Angular
          </div>
          <div className="absolute bottom-[25%] left-0 z-30 rounded-full border border-white/10 bg-bg/90 px-3 py-1.5 text-xs text-fg-soft shadow-lg backdrop-blur">
            Python · pandas
          </div>
          <div className="absolute bottom-[17%] right-0 z-30 rounded-full border border-white/10 bg-bg/90 px-3 py-1.5 text-xs text-fg-soft shadow-lg backdrop-blur">
            Power BI
          </div>
        </div>
      </div>
    </section>
  );
}
