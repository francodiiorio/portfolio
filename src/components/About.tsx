import { education, skillGroups } from "@/data/portfolio";
import { PostIt, Underline } from "./Doodles";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const principles = [
  {
    title: "Cerca del usuario",
    body: "Antes de escribir código, entiendo el problema con el área que lo vive todos los días.",
    color: "yellow",
    rotate: -2,
  },
  {
    title: "IA que resuelve",
    body: "Agentes, extracción de documentos y servidores MCP aplicados a procesos reales.",
    color: "pink",
    rotate: 1.5,
  },
  {
    title: "De punta a punta",
    body: "API en .NET, frontend en Angular o React, mobile en MAUI y deploy en Azure.",
    color: "blue",
    rotate: -1,
  },
] as const;

export default function About() {
  return (
    <section id="sobre-mi" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          note="→ un poco sobre mí"
          title={
            <>
              Developer curioso, de los que <span className="highlight">terminan</span> lo que empiezan.
            </>
          }
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <Reveal className="max-w-2xl space-y-5 text-xl leading-relaxed">
              <p>
                Soy Franco, desarrollador full stack de Buenos Aires. Desde 2024 trabajo como
                consultor en <strong className="font-semibold text-ink">BeON Consulting</strong>,
                llevando proyectos a medida para clientes de salud, finanzas, consumo masivo y
                servicios profesionales.
              </p>
              <p>
                Me gusta participar de todo el recorrido: relevar con el usuario, decidir la
                arquitectura, construir y poner en producción. Fuera del trabajo sigo armando apps
                propias en React y TypeScript, y estudio Ingeniería en Informática en UCEMA.
              </p>
              <div className="pt-2">
                <p className="relative inline-block -rotate-3 font-hand text-6xl font-bold text-pen">
                  Franco
                  <Underline className="absolute -bottom-2 left-0 h-3 w-full text-pen" />
                </p>
                <p className="mt-4 font-hand text-2xl text-pencil">P.D.: soy más de café que de mate.</p>
              </div>
            </Reveal>

            <ul className="mt-14 grid gap-6 sm:grid-cols-3">
              {principles.map((item, index) => (
                <li key={item.title}>
                  <Reveal delay={index * 90} className="h-full">
                    <PostIt color={item.color} rotate={item.rotate} className="h-full">
                      <p className="font-hand text-[1.7rem] font-bold leading-none">{item.title}</p>
                      <p className="mt-2 text-sm leading-relaxed">{item.body}</p>
                    </PostIt>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-12">
            <Reveal>
              <article className="relative rotate-1 border-2 border-ink bg-sheet shadow-[6px_6px_0_0_rgb(var(--ink))]">
                <span className="tape -top-3 left-8 -rotate-3" />
                <h3 className="border-b-2 border-margin/60 px-6 pb-3 pt-6 font-hand text-3xl font-bold text-ink">
                  Formación
                </h3>
                <ol className="ruled px-6 pb-4 pt-2 [background-position:0_8px]">
                  {education.map((item) => (
                    <li key={item.title} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3">
                      <div>
                        <p className="title text-xl">{item.title}</p>
                        <p className="text-sm text-pencil">{item.place}</p>
                      </div>
                      <span className={`font-hand text-xl ${item.current ? "text-margin" : "text-pen"}`}>
                        {item.status}
                      </span>
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>

            <Reveal>
              <article className="relative -rotate-[0.6deg] border-2 border-ink bg-sheet shadow-[6px_6px_0_0_rgb(var(--pen))]">
                <span className="tape -top-3 right-8 rotate-3" />
                <h3 className="border-b-2 border-margin/60 px-6 pb-3 pt-6 font-hand text-3xl font-bold text-ink">
                  Lo que hay en mi cartuchera
                </h3>
                <dl className="space-y-4 px-6 pb-6 pt-4">
                  {skillGroups.map((group) => (
                    <div key={group.title}>
                      <dt className="text-sm font-bold text-ink">{group.title}</dt>
                      <dd className="mt-0.5 text-[15px] leading-relaxed">{group.items.join(", ")}</dd>
                    </div>
                  ))}
                  <div>
                    <dt className="text-sm font-bold text-ink">Idiomas</dt>
                    <dd className="mt-0.5 text-[15px]">Español nativo, inglés intermedio</dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
