import { education, skillGroups } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Profile() {
  return (
    <section id="perfil" className="bg-surface">
      <div className="shell py-20 sm:py-28 lg:py-36">
        <div className="grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <h2 className="h2">Perfil</h2>
          </Reveal>
          <Reveal className="space-y-5 text-pretty text-xl leading-relaxed lg:col-span-6" delay={80}>
            <p>
              Me gusta participar de todo el recorrido: relevar con el usuario, decidir la arquitectura, construir y
              poner en producción. También documento las decisiones técnicas y coordino las entregas.
            </p>
            <p>
              Fuera del trabajo desarrollo mis propias aplicaciones en React y TypeScript, y estudio Ingeniería en
              Informática en la Universidad del CEMA.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-x-8 gap-y-16 lg:mt-28 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="text-2xl font-medium tracking-[-0.025em] text-ink">Tecnologías</h3>
            <dl className="mt-6">
              {skillGroups.map((group) => (
                <Reveal key={group.title} className="rule grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[11rem_1fr]">
                  <dt className="font-medium text-ink">{group.title}</dt>
                  <dd className="text-pretty">{group.items.join(", ")}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="text-2xl font-medium tracking-[-0.025em] text-ink">Formación</h3>
            <ul className="mt-6">
              {education.map((item) => (
                <li key={item.title}>
                  <Reveal className="rule py-5">
                    <p className="font-medium text-ink">{item.title}</p>
                    <p>{item.place}</p>
                    <p className="text-muted">{item.status}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
