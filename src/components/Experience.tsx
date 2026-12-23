import { experience, type WorkHighlight } from "@/data/portfolio";
import {
  BellIcon,
  BriefcaseIcon,
  HeartPulseIcon,
  PinIcon,
  RefreshIcon,
  SparklesIcon,
  TableIcon,
} from "./Icons";
import Reveal from "./Reveal";

const icons: Record<WorkHighlight["icon"], (props: React.SVGProps<SVGSVGElement>) => React.ReactElement> = {
  health: HeartPulseIcon,
  ai: SparklesIcon,
  table: TableIcon,
  bell: BellIcon,
  refresh: RefreshIcon,
};

export default function Experience() {
  return (
    <section id="experiencia" className="relative isolate overflow-x-clip py-24 sm:py-32">
      <div className="absolute right-[-10%] top-1/3 -z-10 h-96 w-96 rounded-full bg-accent/10 blur-[140px]" />
      <div className="container">
        <Reveal className="max-w-2xl">
          <p className="section-label">01 · Experiencia</p>
          <h2 className="section-title mt-3">Dónde trabajo hoy</h2>
          <p className="mt-4 text-zinc-400">
            Trabajo como consultor con clientes de distintas industrias: me siento con el área
            usuaria, defino la arquitectura y entrego aplicaciones web, móviles y soluciones de IA
            generativa sobre Azure.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
          <Reveal className="lg:sticky lg:top-24 lg:self-start">
            <article className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-ink-800/80 to-ink-950/80 p-6 sm:p-8">
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/30">
                  <BriefcaseIcon className="h-6 w-6" />
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 font-mono text-[11px] text-accent-light ring-1 ring-accent/30">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-light" />
                  </span>
                  Actualidad
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold text-white">{experience.company}</h3>
              <p className="mt-1 text-accent-light">{experience.role}</p>
              <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-500">
                <span>{experience.period}</span>
                <span aria-hidden>·</span>
                <span className="inline-flex items-center gap-1">
                  <PinIcon className="h-3.5 w-3.5" />
                  {experience.location}
                </span>
              </p>

              <p className="mt-6 leading-relaxed text-zinc-400">{experience.summary}</p>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologías">
                {experience.stack.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-white/5 pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-zinc-500">También</p>
                <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                  {experience.more.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          <div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {experience.highlights.map((item, index) => {
                const Icon = icons[item.icon];
                return (
                  <li key={item.title} className={index === 0 ? "sm:col-span-2" : undefined}>
                    <Reveal
                      delay={(index % 2) * 90}
                      className="group h-full rounded-2xl border border-white/[0.08] bg-ink-900/60 p-6 transition hover:border-accent/30 hover:bg-ink-900"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04] text-accent ring-1 ring-white/10 transition group-hover:bg-accent/15 group-hover:ring-accent/30">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500">
                          {item.area}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.description}</p>
                      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologías">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-zinc-300 ring-1 ring-white/[0.06]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
            <p className="mt-6 text-sm text-zinc-500">
              Son proyectos para clientes, así que el código y los nombres quedan bajo
              confidencialidad. Si querés, te cuento más en una charla.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
