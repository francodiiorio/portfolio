"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { CircleMark } from "./Doodles";
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const lineArt: React.CSSProperties = {
  WebkitMaskImage: "url(/perfil2.png)",
  maskImage: "url(/perfil2.png)",
  WebkitMaskSize: "100% 100%",
  maskSize: "100% 100%",
};

export default function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contacto" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          note="→ ¿charlamos?"
          title={
            <>
              ¿Trabajamos{" "}
              <span className="relative inline-block px-1">
                juntos?
                <CircleMark className="absolute -inset-x-4 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+2rem)] text-margin" />
              </span>
            </>
          }
          intro="Hoy trabajo como developer, pero siempre estoy abierto a proyectos freelance y a propuestas interesantes. Si tenés una idea, un proyecto o simplemente querés charlar, escribime."
        />

        {/* Sobre de correo aéreo. */}
        <Reveal className="mt-16">
          <div className="mx-auto max-w-4xl -rotate-[0.8deg] bg-[repeating-linear-gradient(135deg,rgb(var(--margin))_0_14px,transparent_14px_28px,rgb(var(--pen))_28px_42px,transparent_42px_56px)] p-2.5 shadow-[0_30px_50px_-30px_rgba(0,0,0,0.5)]">
            <div className="relative bg-sheet px-6 pb-10 pt-8 sm:px-12 sm:pb-12 sm:pt-10">
              {/* Estampilla con el avatar y matasellos. */}
              <div className="absolute right-5 top-5 rotate-3 sm:right-8 sm:top-7">
                <div className="h-28 w-24 bg-marker/50 p-2 dark:bg-pen/20 outline-dashed outline-[3px] -outline-offset-2 outline-sheet sm:h-32 sm:w-28">
                  <div className="flex h-full flex-col border-2 border-ink/80 bg-sheet/60">
                    <div className="relative flex-1">
                      <span className="absolute inset-0 bg-ink" style={lineArt} />
                    </div>
                    <p className="border-t-2 border-ink/80 text-center font-display text-[10px] font-extrabold leading-5 text-ink">
                      BS. AS. ‘26
                    </p>
                  </div>
                </div>
                <div className="absolute -bottom-10 -left-16 hidden h-20 w-20 sm:grid -rotate-12 place-items-center rounded-full border-2 border-pen/60 text-center font-display text-[9px] font-bold uppercase leading-tight text-pen/70">
                  Buenos
                  <br />
                  Aires
                  <br />
                  Argentina
                </div>
              </div>

              <p className="font-hand text-2xl text-pencil">Para:</p>
              <a
                href={`mailto:${profile.email}`}
                className="title mt-1 block max-w-[calc(100%-7rem)] break-all text-[1.7rem] leading-tight underline decoration-pen/40 decoration-[3px] underline-offset-[6px] transition-colors hover:text-pen sm:max-w-[calc(100%-9rem)] sm:text-[2.6rem]"
              >
                {profile.email}
              </a>

              <p className="mt-8 font-hand text-2xl text-pencil">De:</p>
              <p className="font-hand text-3xl text-pen">vos, con una idea en mente</p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a href={`mailto:${profile.email}`} className="btn-primary">
                  Escribime
                </a>
                <button type="button" onClick={copyEmail} className="btn-secondary">
                  {copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
                  <span aria-live="polite">{copied ? "¡Copiado!" : "Copiar email"}</span>
                </button>
                <span className="flex gap-5 pl-1">
                  <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1 text-sm">
                    LinkedIn
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                  <a href={profile.socials.github} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1 text-sm">
                    GitHub
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
