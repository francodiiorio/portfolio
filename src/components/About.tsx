import { education, skillGroups } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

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
    <section id="sobre-mi" className="bg-paper-50 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          index="03"
          label="Sobre mí"
          title={
            <>
              Developer curioso, de los que <em className="italic text-clay">terminan</em> lo que
              empiezan.
            </>
          }
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="display text-2xl leading-snug sm:text-[1.9rem]">
                Soy Franco, desarrollador full stack de Buenos Aires. Desde 2024 trabajo como
                consultor en BeON Consulting, llevando proyectos a medida para clientes de salud,
                finanzas, consumo masivo y servicios profesionales.
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed">
                Me gusta participar de todo el recorrido: relevar con el usuario, decidir la
                arquitectura, construir y poner en producción. Fuera del trabajo sigo armando apps
                propias en React y TypeScript, y estudio Ingeniería en Informática en UCEMA.
              </p>
            </Reveal>

            <ol className="mt-14 grid gap-8 sm:grid-cols-3 sm:gap-6">
              {principles.map((item, index) => (
                <li key={item.title} className="border-t border-ink pt-4">
                  <Reveal delay={index * 90}>
                    <p className="font-mono text-xs text-clay">0{index + 1}</p>
                    <p className="display mt-3 text-xl">{item.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-12 lg:col-span-5">
            <Reveal>
              <p className="eyebrow">Formación</p>
              <ol className="mt-4">
                {education.map((item) => (
                  <li
                    key={item.title}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-ink/15 py-4"
                  >
                    <div>
                      <p className="display text-xl">{item.title}</p>
                      <p className="mt-0.5 text-sm text-ink-500">{item.place}</p>
                    </div>
                    <span className={`font-mono text-[11px] ${item.current ? "text-clay" : "text-ink-500"}`}>
                      {item.status}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal>
              <p className="eyebrow">Stack y herramientas</p>
              <dl className="mt-4">
                {skillGroups.map((group) => (
                  <div key={group.title} className="border-t border-ink/15 py-4">
                    <dt className="text-sm font-medium text-ink">{group.title}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink-500">{group.items.join(" · ")}</dd>
                  </div>
                ))}
                <div className="border-t border-ink/15 py-4">
                  <dt className="text-sm font-medium text-ink">Idiomas</dt>
                  <dd className="mt-1.5 text-sm text-ink-500">Español nativo · Inglés intermedio</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
