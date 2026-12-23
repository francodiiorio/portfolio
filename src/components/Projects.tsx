"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ALL = "Todos";
const filters = [ALL, "React", "TypeScript", "React Native", ".NET", "Node"];

export default function Projects() {
  const [filter, setFilter] = useState(ALL);

  const visible = useMemo(
    () => (filter === ALL ? projects : projects.filter((project) => project.tags.includes(filter))),
    [filter],
  );

  return (
    <section id="proyectos" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          index="02"
          label="Proyectos personales"
          aside={`${projects.length} proyectos`}
          title={
            <>
              Cosas que construí <em className="italic text-clay">por mi cuenta</em>
            </>
          }
          intro="Fuera del trabajo con clientes: apps local-first en TypeScript, sistemas en .NET y mobile con React Native. Los que dicen “en vivo” se pueden probar ahora."
        />

        <Reveal>
          <div
            className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-ink/15 pb-3"
            role="group"
            aria-label="Filtrar por tecnología"
          >
            <span className="eyebrow mr-2">Filtrar</span>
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
                  className={`relative text-sm transition-colors ${
                    selected ? "text-ink" : "text-ink-500 hover:text-ink"
                  }`}
                >
                  {tech}
                  <sup className="ml-0.5 font-mono text-[10px] text-clay">{count}</sup>
                  <span
                    className={`absolute -bottom-[13px] left-0 h-0.5 bg-clay transition-all duration-300 ${
                      selected ? "w-full" : "w-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {visible.map((project, index) => (
            <Reveal key={`${filter}-${project.slug}`} delay={(index % 3) * 90} className="h-full">
              <ProjectCard project={project} priority={index < 3 && filter === ALL} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
