import Image from "next/image";
import { projects, type Project } from "@/data/portfolio";
import { ArrowUpRightIcon } from "./Icons";
import Reveal from "./Reveal";

const [main, ...rest] = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

function Media({ project, wide = false }: { project: Project; wide?: boolean }) {
  if (!project.screens) return null;
  const { desktop, mobile } = project.screens;

  return (
    <a
      href={project.demo}
      target="_blank"
      rel="noreferrer"
      tabIndex={-1}
      aria-hidden
      className={`media group/media relative block overflow-hidden bg-surface ${
        wide ? "aspect-[4/3.4] sm:aspect-[16/9.4]" : "aspect-[4/3.4]"
      }`}
    >
      <span
        className={`shot absolute block ${
          wide ? "left-[6%] top-[9%] w-[120%] sm:left-[7%] sm:top-[9%] sm:w-[86%]" : "left-[8%] top-[12%] w-[118%]"
        }`}
      >
        <Image
          src={desktop}
          alt=""
          width={2880}
          height={1800}
          sizes={wide ? "(min-width: 1024px) 80vw, 110vw" : "(min-width: 1024px) 55vw, 110vw"}
          className="h-auto w-full rounded-[6px] shadow-[0_24px_60px_-24px_rgba(22,19,20,0.45)] transition-transform duration-700 ease-out group-hover/media:-translate-y-2"
        />
      </span>
      {mobile && (
        <span
          className={`drift absolute block ${
            wide ? "bottom-[-14%] right-[6%] w-[27%] sm:bottom-[-8%] sm:right-[5%] sm:w-[17%]" : "bottom-[-16%] right-[7%] w-[27%]"
          }`}
        >
          <Image
            src={mobile}
            alt=""
            width={780}
            height={1688}
            sizes="(min-width: 1024px) 20vw, 30vw"
            className={`h-auto w-full rounded-[clamp(10px,1.4vw,22px)] shadow-[0_24px_50px_-16px_rgba(22,19,20,0.6)] ring-1 ring-black/10 dark:ring-white/10 ${wide ? "" : "!ring-2 !ring-[#4b4748]"}`}
          />
        </span>
      )}
    </a>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <p className="flex flex-wrap gap-x-7 gap-y-3">
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer" className="link">
          Abrir {project.title}
          <ArrowUpRightIcon className="h-4 w-4" />
        </a>
      )}
      <a href={project.repository} target="_blank" rel="noreferrer" className="link">
        Código<span className="sr-only"> de {project.title}</span>
      </a>
    </p>
  );
}

export default function Work() {
  return (
    <section id="proyectos" className="shell py-20 sm:py-28 lg:py-36">
      <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <h2 className="h2">Proyectos propios</h2>
        </Reveal>
        <Reveal className="lg:col-span-6" delay={80}>
          <p className="max-w-[56ch] text-pretty lg:pt-3">
            Aplicaciones que diseñé y programé por mi cuenta. Las tres primeras están publicadas y se pueden usar.
          </p>
        </Reveal>
      </div>

      <Reveal variant="group" className="mt-14 lg:mt-20">
        <article>
          <Media project={main} wide />
          <div className="mt-8 grid gap-x-8 gap-y-4 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="text-3xl font-medium tracking-[-0.03em] text-ink lg:text-4xl">{main.title}</h3>
              <p className="mt-1 text-lg text-muted">{main.tagline}</p>
            </div>
            <div className="lg:col-span-6">
              <p className="max-w-[62ch] text-pretty">{main.description}</p>
              <p className="mb-6 mt-4 text-base text-muted">{main.tags.join(", ")}</p>
              <Links project={main} />
            </div>
          </div>
        </article>
      </Reveal>

      <div className="mt-20 grid gap-x-8 gap-y-20 lg:mt-28 lg:grid-cols-2">
        {rest.map((project) => (
          <Reveal key={project.slug} variant="group">
            <article>
              <Media project={project} />
              <h3 className="mt-8 text-3xl font-medium tracking-[-0.03em] text-ink">{project.title}</h3>
              <p className="mt-1 text-lg text-muted">{project.tagline}</p>
              <p className="mt-4 max-w-[58ch] text-pretty">{project.description}</p>
              <p className="mb-6 mt-4 text-base text-muted">{project.tags.join(", ")}</p>
              <Links project={project} />
            </article>
          </Reveal>
        ))}
      </div>

      <h3 className="mt-24 text-2xl font-medium tracking-[-0.025em] text-ink lg:mt-32">Otros proyectos</h3>
      <ul className="mt-8">
        {others.map((project) => (
          <li key={project.slug}>
            <Reveal className="rule">
              <a
                href={project.repository}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[1fr_auto] gap-x-8 gap-y-1 py-6 lg:grid-cols-12"
              >
                <span className="text-xl font-medium tracking-[-0.02em] text-ink transition-transform duration-500 ease-out group-hover:translate-x-2 lg:col-span-3">
                  {project.title}
                </span>
                <ArrowUpRightIcon className="h-5 w-5 self-center text-ink transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 lg:order-last lg:justify-self-end" />
                <span className="col-span-2 lg:col-span-4">{project.tagline}</span>
                <span className="col-span-2 text-base text-muted lg:col-span-4">{project.tags.join(", ")}</span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
