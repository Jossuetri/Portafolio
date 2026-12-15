import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Code2, X } from "lucide-react";
import { PROJECTS, PROFILE, TECH_STACK } from "../data";

const external = { target: "_blank", rel: "noreferrer" };
const techColors = {
  ...Object.fromEntries(TECH_STACK.map(({ name, color }) => [name.toLowerCase(), color])),
  php: "#a78bfa",
  typescript: "#3178c6",
  mvvm: "#a78bfa",
  pandas: "#facc15",
  "scikit-learn": "#f89939",
  javascript: "#f7df1e",
  css: "#38bdf8",
};

function ProjectLink({ href, children, primary = false }) {
  const className = `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
    primary
      ? "border-accent bg-accent text-bg hover:bg-accent-2"
      : "border-white/10 bg-white/[0.04] text-fg hover:border-accent/50 hover:bg-accent/10"
  }`;

  return href ? (
    <a href={href} {...external} className={className}>{children}</a>
  ) : (
    <span aria-disabled="true" className={`${className} cursor-not-allowed opacity-45`}>
      {children} <span className="text-xs font-normal">Próximamente</span>
    </span>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="border-t border-white/5 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold tracking-widest text-accent">PROYECTOS DESTACADOS</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Algunas cosas que he construido</h2>
          </div>
          {PROFILE.github && (
            <a href={PROFILE.github} {...external} className="hidden items-center gap-1 text-sm text-accent hover:underline sm:inline-flex">
              Ver todos <ArrowRight size={14} />
            </a>
          )}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((project) => (
            <button
              key={project.title}
              type="button"
              onClick={() => setSelectedProject(project)}
              aria-label={`Ver detalles de ${project.title}`}
              className="group flex min-h-full flex-col overflow-hidden rounded-2xl border border-[#232B42] bg-[#131826] text-left shadow-[0_8px_30px_rgb(0_0_0/0.12)] transition duration-200 hover:-translate-y-1 hover:border-[#38BDF8] hover:shadow-[0_12px_32px_rgba(56,189,248,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <div className="flex h-36 w-full items-center justify-center overflow-hidden border-b border-white/[0.06] bg-gradient-to-br from-surface-2 to-surface">
                {project.image ? (
                  <img src={project.image} alt={`Vista previa de ${project.title}`} className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" loading="lazy" />
                ) : (
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[rgba(56,189,248,0.3)] bg-[rgba(56,189,248,0.12)] text-[#38BDF8] shadow-[0_0_24px_rgba(56,189,248,0.16)]" aria-label="Sin vista previa">
                    <Code2 size={25} strokeWidth={1.8} />
                  </span>
                )}
              </div>
              <div className="flex w-full flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold leading-snug text-white">{project.title}</h3>
                  <span className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium" style={{ backgroundColor: `${project.tagColor}22`, color: project.tagColor }}>
                    {project.tag}
                  </span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#94A3B8]">{project.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  Ver detalles <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="relative grid max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-3xl border border-white/10 bg-surface shadow-2xl sm:max-h-[85vh] sm:grid-cols-[1.1fr_0.9fr] sm:rounded-3xl"
          >
            <button type="button" onClick={() => setSelectedProject(null)} aria-label="Cerrar detalles" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-bg/80 text-muted transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              <X size={18} />
            </button>
            <div className="order-1 flex min-h-52 items-center justify-center border-b border-white/[0.06] bg-gradient-to-br from-surface-2 to-bg sm:order-2 sm:min-h-full sm:border-b-0 sm:border-l">
              {selectedProject.image ? (
                <img src={selectedProject.image} alt={`Vista previa de ${selectedProject.title}`} className="h-full max-h-80 w-full object-cover sm:max-h-full" />
              ) : (
                <span className="text-sm text-subtle">Vista previa del proyecto</span>
              )}
            </div>
            <div className="order-2 flex flex-col p-6 sm:order-1 sm:p-9">
              <span className="w-fit rounded-full px-3 py-1 text-xs font-semibold" style={{ backgroundColor: `${selectedProject.tagColor}22`, color: selectedProject.tagColor }}>
                {selectedProject.tag}
              </span>
              <h2 id="project-dialog-title" className="mt-4 pr-8 text-2xl font-bold leading-tight sm:text-3xl">{selectedProject.title}</h2>
              <p className="mt-4 leading-7 text-muted">{selectedProject.desc}</p>
              <h3 className="mt-7 text-sm font-semibold text-fg">Tecnologías utilizadas</h3>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tecnologías utilizadas">
                {(selectedProject.technologies?.length ? selectedProject.technologies : [selectedProject.tag]).map((tech) => (
                  <li
                    key={tech}
                    className="tech-chip rounded-full bg-surface/80 px-3 py-1.5 text-xs text-fg-soft"
                    style={{ "--tech-color": techColors[tech.toLowerCase()] ?? selectedProject.tagColor }}
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <ProjectLink href={selectedProject.demo} primary>Ver demo <ArrowUpRight size={15} /></ProjectLink>
                <ProjectLink href={selectedProject.repo}>Ver repositorio <Code2 size={15} /></ProjectLink>
              </div>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
