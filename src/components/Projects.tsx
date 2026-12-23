"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/portfolio";
import { CircleMark } from "./Doodles";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ALL = "Todos";
const filters = [ALL, "React", "TypeScript", "React Native", ".NET", "Node"];
const tilts = [-2, 1.5, -1, 2, -1.5, 1];

export default function Projects() {
  const [filter, setFilter] = useState(ALL);

  const visible = useMemo(
    () => (filter === ALL ? projects : projects.filter((project) => project.tags.includes(filter))),
    [filter],
  );

  return (
    <section id="proyectos" className="relative overflow-hidden border-y-2 border-ink/10 bg-ink/[0.025] py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          note="→ lo que hago por mi cuenta"
          title={
            <>
              Proyectos <span className="highlight">personales</span>
            </>
          }
          intro="Apps local-first en TypeScript, sistemas en .NET y mobile con React Native. Las que tienen el sello “online” se pueden probar ahora."
        />

        <Reveal>
          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2" role="group" aria-label="Filtrar por tecnología">
            <span className="font-hand text-2xl text-pen">filtrar:</span>
            {filters.map((tech) => {
              const count =
                tech === ALL ? projects.length : projects.filter((project) => project.tags.includes(tech)).length;
              const selected = filter === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(tech)}
                  className={`relative px-1 py-1 text-[15px] font-semibold transition-colors ${
                    selected ? "text-ink" : "text-pencil hover:text-ink"
                  }`}
                >
                  {tech}
                  <sup className="ml-0.5 font-hand text-base text-margin">{count}</sup>
                  {selected && (
                    <CircleMark
                      key={tech}
                      className="draw-now absolute -inset-x-3 -inset-y-1.5 h-[calc(100%+0.75rem)] w-[calc(100%+1.5rem)] text-pen [--draw-delay:0s]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-14 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {visible.map((project, index) => (
            <Reveal key={`${filter}-${project.slug}`} delay={(index % 3) * 90} className="h-full">
              <ProjectCard project={project} tilt={tilts[index % tilts.length]} priority={index < 3 && filter === ALL} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
