import Image from "next/image";
import type { Project } from "@/data/portfolio";
import { ArrowUpRightIcon } from "./Icons";

type ProjectCardProps = { project: Project; priority?: boolean; tilt?: number };

/** Proyecto como foto pegada con cinta en el cuaderno. */
export default function ProjectCard({ project, priority = false, tilt = 0 }: ProjectCardProps) {
  const href = project.demo ?? project.repository;

  return (
    <article className="group relative flex h-full flex-col">
      <div
        className="relative bg-sheet p-3 pb-2 shadow-[0_18px_30px_-18px_rgba(0,0,0,0.55)] ring-1 ring-ink/10 transition duration-300 ease-out group-hover:!rotate-0 group-hover:-translate-y-1.5"
        style={{ transform: `rotate(${tilt}deg)` }}
      >
        <span className="tape -top-3 left-1/2 z-10 -translate-x-1/2 -rotate-3" />
        <div className="relative aspect-[4/3] overflow-hidden bg-paper ring-1 ring-ink/10">
          {project.image ? (
            <Image
              src={project.image}
              alt=""
              fill
              priority={priority}
              sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
              className="object-cover object-top"
            />
          ) : (
            <div className="ruled absolute inset-0 grid place-items-center p-6">
              <span className="-rotate-3 font-hand text-3xl text-pencil">(sin foto todavía)</span>
            </div>
          )}
          {project.demo && (
            <span className="absolute right-2 top-2 rotate-6 rounded-sm border-2 border-margin bg-sheet/90 px-1.5 py-0.5 font-display text-[11px] font-extrabold uppercase tracking-wide text-margin">
              Online
            </span>
          )}
        </div>
        <h3 className="mt-2 px-1 font-hand text-[2rem] font-bold leading-tight text-ink">
          <a href={href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0">
            {project.title}
          </a>
        </h3>
      </div>

      <div className="flex flex-1 flex-col px-1 pt-5">
        <p className="font-semibold text-ink">{project.tagline}</p>
        <p className="mt-2 text-[15px] leading-relaxed">{project.description}</p>
        <p className="mt-3 text-[13px] font-medium text-pencil">{project.tags.join(" · ")}</p>

        <div className="relative z-10 mt-auto flex items-center gap-5 pt-5 text-sm">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1">
              Ver demo
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          )}
          <a href={project.repository} target="_blank" rel="noreferrer" className="link !text-pencil hover:!text-pen">
            Código
          </a>
        </div>
      </div>
    </article>
  );
}
