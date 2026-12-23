import Image from "next/image";
import type { Project } from "@/data/portfolio";
import { ArrowUpRightIcon } from "./Icons";

export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const href = project.demo ?? project.repository;

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[16/11] overflow-hidden rounded-md bg-paper-200 ring-1 ring-ink/10">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
            className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center p-6">
            <span className="display text-center text-3xl italic text-ink-400">{project.title}</span>
          </div>
        )}
        {project.demo && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-clay" />
            En vivo
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <p className="eyebrow text-clay">{project.tagline}</p>
        <h3 className="display mt-2 text-2xl transition-colors group-hover:text-clay">
          <a href={href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0">
            {project.title}
          </a>
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-x-3.5 gap-y-1 font-mono text-[11.5px] text-ink-500" aria-label="Tecnologías">
          {project.tags.map((tag) => (
            <li key={tag} className="before:mr-1.5 before:text-ink/30 before:content-['/']">
              {tag}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-auto flex items-center gap-5 pt-5 text-sm">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1 font-medium text-ink">
              Ver demo
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          )}
          <a href={project.repository} target="_blank" rel="noreferrer" className="link text-ink-500">
            Código
          </a>
        </div>
      </div>
    </article>
  );
}
