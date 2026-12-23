import { experience, profile, projects } from "@/data/portfolio";
import Avatar from "./Avatar";
import { ArrowDownIcon } from "./Icons";

export default function Hero() {
  const years = Math.floor((Date.now() - experience.start.getTime()) / (365.25 * 24 * 60 * 60 * 1000));

  const facts = [
    { label: "Experiencia", value: `${years}+ años` },
    { label: "Hoy en", value: experience.company },
    { label: "Proyectos propios", value: String(projects.length) },
    { label: "Base", value: "Buenos Aires" },
  ];

  return (
    <section id="inicio" className="relative pb-16 pt-28 sm:pt-36">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow animate-fade-up flex flex-wrap items-center gap-x-3 gap-y-1 text-ink">
              <span>{profile.role}</span>
              <span className="hidden h-px w-8 bg-ink/30 sm:block" />
              <span className="text-ink-500">.NET · Angular · React · Azure</span>
            </p>

            <h1 className="display animate-fade-up mt-6 text-[3.3rem] font-normal leading-[0.95] [animation-delay:80ms] sm:text-7xl lg:text-[5.4rem]">
              Hola, soy Franco.
              <br />
              Construyo apps <em className="whitespace-nowrap italic text-clay">a medida.</em>
            </h1>

            <p className="animate-fade-up mt-8 max-w-xl text-lg leading-relaxed text-ink-700 [animation-delay:160ms]">
              Desarrollador full stack en Buenos Aires. Trabajo con las áreas usuarias, tomo las
              decisiones de arquitectura y entrego aplicaciones web, móviles y soluciones de IA
              generativa.
            </p>

            <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 [animation-delay:240ms]">
              <a href="#experiencia" className="btn-primary">
                Ver mi trabajo
                <ArrowDownIcon className="h-4 w-4" />
              </a>
              <a href={profile.cv} download="Franco Di Iorio - CV 2026.pdf" className="link text-sm font-medium text-ink">
                Descargar CV
              </a>
              <a href={profile.socials.github} target="_blank" rel="noreferrer" className="link text-sm text-ink-500">
                GitHub
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="link text-sm text-ink-500">
                LinkedIn
              </a>
            </div>
          </div>

          <div className="animate-fade-up [animation-delay:200ms] lg:col-span-5">
            <Avatar />
          </div>
        </div>

        <dl className="animate-fade-up mt-16 grid grid-cols-2 border-t border-ink [animation-delay:320ms] lg:grid-cols-4">
          {facts.map((fact, index) => (
            <div
              key={fact.label}
              className={`py-5 ${index % 2 === 1 ? "border-l border-ink/15 pl-5" : "pr-5"} ${
                index > 1 ? "border-t border-ink/15 lg:border-t-0" : ""
              } ${index === 2 ? "lg:border-l lg:pl-5" : ""}`}
            >
              <dt className="eyebrow">{fact.label}</dt>
              <dd className="display mt-2 text-2xl sm:text-3xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
