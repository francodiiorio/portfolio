import { experience } from "@/data/portfolio";
import { Check, CircleMark, PostIt } from "./Doodles";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experiencia" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          note="→ en qué ando"
          title={
            <>
              Dónde trabajo{" "}
              <span className="relative inline-block px-1">
                hoy
                <CircleMark className="absolute -inset-x-4 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+2rem)] text-margin" />
              </span>
            </>
          }
          intro="Trabajo como consultor con clientes de distintas industrias: me siento con el área usuaria, defino la arquitectura y entrego aplicaciones web, móviles y soluciones de IA generativa sobre Azure."
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Ficha de cartulina con la empresa. */}
          <Reveal className="lg:self-start lg:[@media(min-height:960px)]:sticky lg:[@media(min-height:960px)]:top-24">
            <article className="relative -rotate-1 border-2 border-ink bg-sheet shadow-[6px_6px_0_0_rgb(var(--ink))]">
              <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2" />
              <div className="border-b-2 border-margin/60 px-6 pb-3 pt-6">
                <p className="font-hand text-xl text-pen">ficha n.º 1 · {experience.period}</p>
                <h3 className="title mt-1 text-4xl">{experience.company}</h3>
                <p className="mt-1 font-semibold text-ink">{experience.role}</p>
                <p className="text-sm text-pencil">{experience.location}</p>
              </div>
              <div className="ruled px-6 pb-6 pt-4 [background-position:0_10px]">
                <p className="leading-8">{experience.summary}</p>

                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologías">
                  {experience.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border-2 border-dashed border-ink/20 bg-sheet px-2 py-0.5 text-[13px] font-medium text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 font-hand text-2xl text-pen">y además…</p>
                <ul className="mt-1 space-y-1.5">
                  {experience.more.map((item) => (
                    <li key={item} className="flex gap-2 text-[15px]">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-margin" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          <div>
            <ol className="space-y-2">
              {experience.highlights.map((item, index) => (
                <li key={item.title}>
                  <Reveal className="group grid grid-cols-[2.75rem_1fr] gap-x-3 border-b-2 border-dashed border-ink/15 pb-8 pt-6">
                    <span className="self-start justify-self-start font-hand text-5xl font-bold leading-none text-margin transition-transform group-hover:-rotate-12">
                      {index + 1}.
                    </span>
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <h3 className="title text-2xl sm:text-[1.7rem]">{item.title}</h3>
                        <span className="-rotate-2 pr-1.5 font-hand text-xl text-pen">#{item.area.toLowerCase()}</span>
                      </div>
                      <p className="mt-3 max-w-2xl leading-relaxed">{item.description}</p>
                      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologías">
                        {item.tags.map((tag) => (
                          <li key={tag} className="rounded-md bg-ink/[0.06] px-2 py-0.5 text-[13px] font-medium text-ink">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal className="mt-10 flex justify-end">
              <PostIt color="yellow" rotate={2} className="max-w-sm">
                <p className="font-hand text-[1.45rem] leading-snug">
                  Son proyectos para clientes, así que el código y los nombres quedan bajo
                  confidencialidad.
                </p>
              </PostIt>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
