import { ArrowUpRight } from "lucide-react";
import { ABOUT_META, ABOUT_TEXT } from "../data";
import fotoTrabajando from "../assets/foto_trabajando.jpg";
import { DockerIcon, FastAPIIcon, JSONSchemaIcon, PythonIcon } from "./TechMarks";

export default function About() {
  return (
    <section id="about" className="border-t border-white/5 px-6 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="group relative h-64 sm:h-80">
          <div className="absolute -inset-1 rounded-[1.4rem] bg-gradient-to-br from-accent via-fuchsia-500/70 to-sky-400/70 opacity-70 blur-md transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute inset-0 rounded-2xl border border-white/20 bg-surface p-[2px] shadow-2xl shadow-black/40">
            <div className="relative h-full overflow-hidden rounded-[calc(1rem-2px)]">
              <img
                src={fotoTrabajando}
                alt="Jossue trabajando en su computadora y estudiando programación"
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-sky-400/20 mix-blend-screen" />
              <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_55px_14px_rgba(11,14,26,0.7)]" />
            </div>
          </div>

          <div className="tech-float absolute -left-4 top-[18%] z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-bg/95 p-2.5 shadow-xl shadow-black/40 sm:-left-6 sm:h-14 sm:w-14">
            <FastAPIIcon className="h-full w-full" />
          </div>
          <div className="tech-float absolute -right-3 top-[14%] z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-bg/95 p-2.5 shadow-xl shadow-black/40 sm:-right-5 sm:h-14 sm:w-14" style={{ animationDelay: "-0.8s" }}>
            <PythonIcon className="h-full w-full" />
          </div>
          <div className="tech-float absolute -right-4 top-[42%] z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-bg/95 p-2.5 shadow-xl shadow-black/40 sm:-right-6 sm:h-14 sm:w-14" style={{ animationDelay: "-1.7s" }}>
            <JSONSchemaIcon className="h-full w-full" />
          </div>
          <div className="tech-float absolute -left-3 bottom-[13%] z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-bg/95 p-2.5 shadow-xl shadow-black/40 sm:-left-5 sm:h-14 sm:w-14" style={{ animationDelay: "-3.2s" }}>
            <DockerIcon className="h-full w-full" />
          </div>
        </div>

        <div>
          <span className="text-xs font-semibold tracking-widest text-accent">SOBRE MÍ</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Mi camino para resolver problemas y mejorar con los datos
          </h2>
          <div className="mt-4 flex max-w-xl flex-col gap-3 text-muted">
            {ABOUT_TEXT.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            {ABOUT_META.map(({ icon: Icon, label, value, accent, bubbleColor, corner }, index) => (
              <div
                key={label}
                className={`meta-card meta-corners-${corner} flex min-w-0 items-center gap-3 rounded-xl bg-surface/50 px-3 py-3`}
                style={{ "--meta-color": bubbleColor }}
              >
                <span className="meta-icon-bubble tech-float flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ animationDelay: `${index * -1.1}s` }}>
                  <Icon size={17} style={{ color: bubbleColor }} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] text-subtle">{label}</p>
                  <p className={`truncate text-sm ${accent ? "text-emerald-400" : "text-fg"}`}>{value}</p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="#projects"
            className="mt-7 inline-flex items-center gap-2 rounded-lg border border-accent/40 px-5 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
          >
            Ver mis proyectos <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
