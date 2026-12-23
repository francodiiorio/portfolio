import { education, skillGroups } from "@/data/portfolio";
import { CapIcon } from "./Icons";
import Reveal from "./Reveal";

const principles = [
  {
    title: "Cerca del usuario",
    body: "Antes de escribir código, entiendo el problema con el área que lo vive todos los días.",
  },
  {
    title: "IA que resuelve",
    body: "Agentes, extracción de documentos y servidores MCP aplicados a procesos reales.",
  },
  {
    title: "De punta a punta",
    body: "API en .NET, frontend en Angular o React, mobile en MAUI y deploy en Azure.",
  },
];

export default function About() {
  return (
    <section id="sobre-mi" className="relative border-y border-white/5 bg-ink-900/40 py-24 sm:py-32">
      <div className="container grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="section-label">03 · Sobre mí</p>
          <h2 className="section-title mt-3">Developer curioso, de los que terminan lo que empiezan.</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-zinc-400">
            <p>
              Soy Franco, desarrollador full stack de Buenos Aires. Desde 2024 trabajo como
              consultor en BeON Consulting, donde llevo proyectos a medida para clientes de salud,
              finanzas, consumo masivo y servicios profesionales, muchas veces varios en paralelo.
            </p>
            <p>
              Me gusta participar de todo el recorrido: relevar con el usuario, decidir la
              arquitectura, construir y poner en producción. Fuera del trabajo sigo armando apps
              propias en React y TypeScript, y estudio Ingeniería en Informática en UCEMA.
            </p>
          </div>

          <ol className="mt-8 space-y-3">
            {education.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-ink-950/60 p-5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
                  <CapIcon className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="font-medium text-white">{item.title}</p>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${
                        item.current
                          ? "bg-accent/15 text-accent-light ring-1 ring-accent/30"
                          : "bg-white/5 text-zinc-400 ring-1 ring-white/10"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-zinc-400">{item.place}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="space-y-10">
          <div className="grid gap-4 sm:grid-cols-3">
            {principles.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 90}
                className="rounded-2xl border border-white/[0.08] bg-ink-950/60 p-5"
              >
                <p className="font-mono text-xs text-accent">0{index + 1}</p>
                <p className="mt-3 font-medium text-white">{item.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="rounded-2xl border border-white/[0.08] bg-ink-950/60 p-6 sm:p-8">
            <h3 className="font-display text-lg font-semibold text-white">Stack y herramientas</h3>
            <dl className="mt-6 space-y-6">
              {skillGroups.map((group) => (
                <div key={group.title} className="grid gap-3 sm:grid-cols-[10rem_1fr]">
                  <dt className="pt-1 font-mono text-xs uppercase tracking-[0.15em] text-zinc-500">
                    {group.title}
                  </dt>
                  <dd className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-zinc-200 transition hover:border-accent/40 hover:text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 border-t border-white/5 pt-5 text-sm text-zinc-500">
              Idiomas: español nativo · inglés intermedio
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
