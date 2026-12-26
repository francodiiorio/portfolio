import { education, experience, languages, profile } from "@/data/portfolio";
import { DownloadIcon } from "./Icons";
import Reveal from "./Reveal";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

const portrait: React.CSSProperties = {
  WebkitMask: "url(/retrato.webp) no-repeat 50% 0 / 100% auto",
  mask: "url(/retrato.webp) no-repeat 50% 0 / 100% auto",
};

// Lo que un reclutador busca primero, sin tener que recorrer la página.
const facts = [
  { term: "Rol actual", detail: ["Consultor full stack", `${experience.company}, desde 2024`] },
  { term: "Especialidad", detail: [".NET, Angular y React", "IA generativa sobre Azure"] },
  { term: "Formación", detail: [education[0].title, `UCEMA, ${education[0].status.toLowerCase()}`] },
  { term: "Idiomas", detail: languages },
];

export default function Hero() {
  return (
    <section id="inicio" className="pt-[4.5rem]">
      <div className="grid lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col justify-between gap-12 px-5 pb-12 pt-10 sm:px-8 sm:pt-16 lg:pb-14 lg:pl-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))] lg:pr-14 lg:pt-20">
          <h1 className="text-[clamp(2.7rem,6.3vw,6.25rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink">
            <span className="line-mask">
              <span style={delay(250)}>{profile.name}</span>
            </span>
            <span className="line-mask text-muted">
              <span style={delay(340)}>Desarrollador</span>
            </span>
            <span className="line-mask text-muted">
              <span style={delay(430)}>full stack</span>
            </span>
          </h1>

          <div className="max-w-[34rem]">
            <p className="enter text-pretty text-xl leading-normal sm:text-[1.375rem]" style={delay(650)}>
              Trabajo en consultoría con clientes de salud y finanzas. Llevo cada proyecto desde el relevamiento con el
              usuario hasta la puesta en producción, con .NET, Angular, React y Azure.
            </p>
            <div className="enter mt-9 flex flex-wrap items-center gap-x-7 gap-y-5" style={delay(760)}>
              <a
                href={profile.cv}
                download="Franco Di Iorio - CV 2026.pdf"
                className="btn bg-ink text-paper hover:bg-wine hover:text-white"
              >
                Descargar CV
                <DownloadIcon className="h-5 w-5" />
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="link">
                LinkedIn
              </a>
              <a href={profile.socials.github} target="_blank" rel="noreferrer" className="link">
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="panel-open relative h-[30rem] overflow-hidden bg-wine sm:h-[38rem] lg:h-auto">
          <div className="portrait-drift absolute inset-0">
            <div
              role="img"
              aria-label="Retrato en línea de Franco con una notebook en brazos"
              className="portrait-draw absolute left-1/2 top-[9%] aspect-[1420/2004] w-[min(88%,27rem)] -translate-x-1/2 sm:w-[31rem] lg:h-[104%] lg:w-auto"
            >
              <div className="h-full w-full bg-rose" style={portrait} />
            </div>
          </div>
        </div>
      </div>

      <Reveal className="shell" delay={100}>
        <dl className="grid gap-x-8 gap-y-8 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
          {facts.map((fact) => (
            <div key={fact.term}>
              <dt className="text-muted">{fact.term}</dt>
              <dd className="mt-1.5 text-lg leading-snug text-ink">
                {fact.detail.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
