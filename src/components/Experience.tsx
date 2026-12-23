import { experience } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experiencia" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          index="01"
          label="Experiencia"
          aside="2024 — hoy"
          title={
            <>
              Dónde trabajo <em className="italic text-clay">hoy</em>
            </>
          }
          intro="Trabajo como consultor con clientes de distintas industrias: me siento con el área usuaria, defino la arquitectura y entrego aplicaciones web, móviles y soluciones de IA generativa sobre Azure."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="eyebrow">{experience.period}</p>
            <h3 className="display mt-3 text-4xl">{experience.company}</h3>
            <p className="mt-2 font-medium text-clay">{experience.role}</p>
            <p className="mt-1 text-sm text-ink-500">{experience.location}</p>

            <p className="mt-6 leading-relaxed">{experience.summary}</p>

            <p className="eyebrow mt-8">Stack</p>
            <p className="mt-3 font-mono text-[12px] leading-6 text-ink-700">
              {experience.stack.join("  ·  ")}
            </p>

            <p className="eyebrow mt-8">También</p>
            <ul className="mt-3 space-y-2 text-sm">
              {experience.more.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-clay">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="lg:col-span-8">
            <ol>
              {experience.highlights.map((item, index) => (
                <li key={item.title}>
                  <Reveal className="group grid gap-x-6 gap-y-3 border-t border-ink/15 py-8 sm:grid-cols-[3.5rem_1fr]">
                    <span className="font-mono text-xs text-clay">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <h3 className="display text-2xl transition-colors group-hover:text-clay sm:text-[1.75rem]">
                          {item.title}
                        </h3>
                        <span className="eyebrow">{item.area}</span>
                      </div>
                      <p className="mt-3 max-w-2xl leading-relaxed">{item.description}</p>
                      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11.5px] text-ink-500" aria-label="Tecnologías">
                        {item.tags.map((tag) => (
                          <li key={tag} className="before:mr-1.5 before:text-ink/30 before:content-['/']">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
            <p className="border-t border-ink/15 pt-6 font-display text-lg italic text-ink-500">
              Son proyectos para clientes, así que el código y los nombres quedan bajo
              confidencialidad. Si querés, te cuento más en una charla.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
