import { profile } from "@/data/portfolio";
import CopyEmail from "./CopyEmail";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contacto" className="bg-wine text-rose">
      <div className="shell flex min-h-[min(100svh,56rem)] flex-col justify-between gap-20 pb-8 pt-20 sm:pt-28 lg:pt-36">
        <div>
          <Reveal>
            <h2 className="h2 !text-white">Hablemos</h2>
            <p className="mt-6 max-w-[46ch] text-pretty text-xl leading-relaxed">
              Estoy abierto a conocer propuestas y a sumarme a proyectos freelance. El mail es la forma más rápida de
              encontrarme.
            </p>
          </Reveal>
          <Reveal className="mt-14 lg:mt-20" delay={100}>
            <a
              href={`mailto:${profile.email}`}
              className="inline-block whitespace-nowrap text-[min(10vw,6.5rem)] font-medium leading-none tracking-[-0.045em] text-white decoration-1 underline-offset-[0.14em] hover:underline"
            >
              {profile.email}
            </a>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
              <CopyEmail className="btn min-w-[9.5rem] bg-white text-wine hover:bg-rose" />
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="link !text-white">
                LinkedIn
              </a>
              <a href={profile.socials.github} target="_blank" rel="noreferrer" className="link !text-white">
                GitHub
              </a>
              <a href={profile.cv} download="Franco Di Iorio - CV 2026.pdf" className="link !text-white">
                Descargar CV
              </a>
            </div>
          </Reveal>
        </div>
        <footer className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-white/20 pt-6 text-base">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>{profile.location}</p>
        </footer>
      </div>
    </section>
  );
}
