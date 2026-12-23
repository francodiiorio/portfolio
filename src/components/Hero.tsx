import { experience, profile, projects } from "@/data/portfolio";
import Avatar from "./Avatar";
import { Arrow, Check, CoffeeStain, Underline } from "./Doodles";
import { ArrowDownIcon } from "./Icons";

export default function Hero() {
  const years = Math.floor((Date.now() - experience.start.getTime()) / (365.25 * 24 * 60 * 60 * 1000));

  const notes = [
    `${years}+ años en ${experience.company}`,
    `${projects.length} proyectos propios`,
    ".NET · Angular · React · Azure",
  ];

  return (
    <section id="inicio" className="ruled relative overflow-hidden pb-20 pt-24 sm:pt-32">
      {/* Margen rojo del cuaderno. */}
      <span
        className="absolute inset-y-0 left-2.5 w-0.5 bg-margin/45 sm:left-[max(0.75rem,calc(50%-38.25rem))]"
        aria-hidden
      />
      <CoffeeStain className="absolute -bottom-16 left-[38%] hidden w-56 rotate-12 opacity-80 dark:opacity-40 lg:block" />

      <div className="container relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Cada bloque ocupa múltiplos de 2rem (un renglón) para que el texto apoye sobre las líneas. */}
        <div className="self-start">
          <p className="animate-fade-up origin-left -rotate-2 font-hand text-[1.9rem] leading-8 text-pen">
            ¡hola! soy
          </p>
          <h1 className="title animate-fade-up mt-2 text-[3.6rem] leading-[3.5rem] [animation-delay:80ms] sm:text-[6rem] sm:leading-[5.5rem] lg:text-[6.6rem] lg:leading-[6.5rem]">
            Franco
            <br />
            <span className="relative inline-block">
              Di Iorio
              <Underline className="absolute -bottom-3 left-0 h-4 w-full text-margin draw-now [--draw-delay:0.9s]" />
            </span>
          </h1>

          <p className="animate-fade-up relative top-[0.4375rem] mt-10 max-w-xl text-xl leading-8 text-graphite [animation-delay:160ms]">
            Desarrollador full stack en Buenos Aires. Construyo apps{" "}
            <span className="highlight font-semibold text-ink">a medida</span>: me siento con las áreas
            usuarias, decido la arquitectura y entrego aplicaciones web, móviles y soluciones de IA
            generativa.
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-4 [animation-delay:240ms] [&>*]:h-12">
            <a href="#experiencia" className="btn-primary">
              Ver mi trabajo
              <ArrowDownIcon className="h-4 w-4" />
            </a>
            <a href={profile.cv} download="Franco Di Iorio - CV 2026.pdf" className="btn-secondary">
              Descargar CV
            </a>
            <span className="flex items-center gap-4 pl-1">
              <a href={profile.socials.github} target="_blank" rel="noreferrer" className="link text-sm">
                GitHub
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="link text-sm">
                LinkedIn
              </a>
            </span>
          </div>

          <ul className="animate-fade-up relative top-1.5 mt-12 font-hand text-[1.6rem] leading-8 text-pen [animation-delay:320ms]">
            {notes.map((note, index) => (
              <li key={note} className="flex items-start gap-2">
                <Check
                  className="draw-now mt-1 h-6 w-6 shrink-0 text-margin"
                  style={{ "--draw-delay": `${1.2 + index * 0.25}s` } as React.CSSProperties}
                />
                {note}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up relative [animation-delay:200ms]">
          <p className="absolute -top-4 left-2 z-10 hidden -rotate-6 font-hand text-2xl leading-tight text-pen sm:block lg:-left-6 lg:-top-8">
            este soy yo
            <br />
            (versión dibujada)
          </p>
          <Arrow className="draw-now absolute left-24 top-10 z-10 hidden h-14 w-20 rotate-12 text-pen [--draw-delay:1.4s] sm:block lg:left-16 lg:top-6" />
          <Avatar />
        </div>
      </div>
    </section>
  );
}
