"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from "./Icons";
import Reveal from "./Reveal";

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

  const channels = [
    { label: "LinkedIn", href: profile.socials.linkedin },
    { label: "GitHub", href: profile.socials.github },
  ];

  return (
    <section id="contacto" className="bg-ink pb-20 pt-24 text-paper/70 sm:pt-32">
      <div className="container">
        <Reveal>
          <div className="flex items-baseline justify-between gap-4 border-t border-paper/40 pt-4">
            <p className="eyebrow text-paper">
              <span className="text-clay-light">04</span>
              <span className="mx-2 text-paper/40">/</span>
              Contacto
            </p>
            <p className="eyebrow hidden text-paper/50 sm:block">{profile.location}</p>
          </div>

          <h2 className="display mt-12 text-6xl leading-[0.95] text-paper sm:text-8xl lg:text-[8.5rem]">
            ¿Trabajamos <em className="italic text-clay-light">juntos?</em>
          </h2>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <p className="text-lg leading-relaxed lg:col-span-5">
              Hoy trabajo como developer, pero siempre estoy abierto a proyectos freelance y a
              propuestas interesantes. Si tenés una idea, un proyecto o simplemente querés charlar,
              escribime.
            </p>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow text-paper/50">Escribime a</p>
              <a
                href={`mailto:${profile.email}`}
                className="display mt-3 block break-all text-3xl text-paper underline decoration-paper/25 decoration-1 underline-offset-8 transition-colors hover:text-clay-light hover:decoration-clay-light sm:text-[2.6rem] sm:leading-tight"
              >
                {profile.email}
              </a>

              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-4 py-2 text-paper transition hover:border-paper hover:bg-paper hover:text-ink"
                >
                  {copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
                  <span aria-live="polite">{copied ? "¡Copiado!" : "Copiar email"}</span>
                </button>
                {channels.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-paper underline decoration-paper/25 underline-offset-[5px] transition-colors hover:text-clay-light hover:decoration-clay-light"
                  >
                    {label}
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
