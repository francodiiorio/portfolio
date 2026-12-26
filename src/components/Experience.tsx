import { experience } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experiencia" className="shell py-20 sm:py-28 lg:py-36">
      <div className="grid gap-x-8 gap-y-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <h2 className="h2">Experiencia</h2>
        </Reveal>
        <Reveal className="lg:col-span-6" delay={80}>
          <h3 className="text-2xl font-medium tracking-[-0.02em] text-ink">{experience.company}</h3>
          <p className="mt-1 text-muted">
            {experience.role}
            <br />
            {experience.period}, {experience.location}
          </p>
          <p className="mt-6 max-w-[62ch] text-pretty">{experience.summary}</p>
        </Reveal>
      </div>

      <ul className="mt-16 lg:mt-24">
        {experience.highlights.map((item) => (
          <li key={item.title}>
            <Reveal className="rule group grid gap-x-8 gap-y-4 py-9 lg:grid-cols-12 lg:py-11">
              <h4 className="text-balance text-[1.625rem] font-medium leading-tight tracking-[-0.025em] text-ink transition-transform duration-500 ease-out group-hover:translate-x-2 lg:col-span-5 lg:pr-10 lg:text-[1.875rem]">
                {item.title}
              </h4>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="max-w-[62ch] text-pretty">{item.description}</p>
                <p className="mt-4 text-base text-muted">{item.tags.join(", ")}</p>
              </div>
            </Reveal>
          </li>
        ))}
        <li>
          <Reveal className="rule grid gap-x-8 gap-y-4 py-9 lg:grid-cols-12 lg:py-11">
            <h4 className="text-[1.625rem] font-medium leading-tight tracking-[-0.025em] text-ink lg:col-span-5 lg:text-[1.875rem]">
              También
            </h4>
            <ul className="space-y-1.5 lg:col-span-6 lg:col-start-7">
              {experience.more.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </li>
      </ul>

      <Reveal>
        <p className="rule max-w-none pt-6 text-base text-muted">
          Los nombres de los clientes y el código quedan bajo confidencialidad.
        </p>
      </Reveal>
    </section>
  );
}
