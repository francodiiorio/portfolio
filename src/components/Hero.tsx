import { experience, profile, projects } from "@/data/portfolio";
import Avatar from "./Avatar";
import { ArrowDownIcon, DownloadIcon, GithubIcon, LinkedinIcon, PinIcon } from "./Icons";

export default function Hero() {
  const years = Math.floor((Date.now() - experience.start.getTime()) / (365.25 * 24 * 60 * 60 * 1000));

  return (
    <section id="inicio" className="relative isolate overflow-hidden pb-20 pt-32 sm:pt-40 lg:pb-28">
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="absolute -top-40 right-[-10%] -z-10 h-[36rem] w-[36rem] rounded-full bg-accent/20 blur-[140px]" />
      <div className="absolute left-[-15%] top-1/2 -z-10 h-80 w-80 rounded-full bg-cyan-900/30 blur-[120px]" />

      <div className="container grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h1 className="animate-fade-up font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white [animation-delay:80ms] sm:text-6xl lg:text-7xl">
            Hola, soy Franco.
            <span className="mt-2 block text-balance bg-gradient-to-r from-accent-light via-accent to-cyan-200 bg-clip-text text-transparent">
              Construyo apps a medida.
            </span>
          </h1>

          <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-zinc-400 [animation-delay:160ms]">
            {profile.role} en Buenos Aires, especializado en .NET, Angular, React y Azure. Trabajo
            con las áreas usuarias, tomo las decisiones de arquitectura y entrego aplicaciones web,
            móviles y soluciones de IA generativa.
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-3 [animation-delay:240ms]">
            <a href="#experiencia" className="btn-primary">
              Ver mi trabajo
              <ArrowDownIcon className="h-4 w-4" />
            </a>
            <a href={profile.cv} download="Franco Di Iorio - CV 2026.pdf" className="btn-ghost">
              <DownloadIcon className="h-4 w-4" />
              Descargar CV
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid h-10 w-10 place-items-center rounded-full text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <dl className="animate-fade-up mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6 [animation-delay:320ms]">
            <div>
              <dt className="text-xs text-zinc-500">Experiencia</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-white">{years}+ años</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">Proyectos propios</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-white">{projects.length}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1 text-xs text-zinc-500">
                <PinIcon className="h-3.5 w-3.5" />
                Base
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-white">CABA</dd>
            </div>
          </dl>
        </div>

        <div className="animate-fade-up [animation-delay:200ms]">
          <Avatar />
        </div>
      </div>
    </section>
  );
}
