"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/portfolio";
import { CloseIcon, MenuIcon } from "./Icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(navLinks[0].id);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Marca en el menú la sección que ocupa el centro de la pantalla.
  useEffect(() => {
    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-ink/10 bg-paper/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="container flex h-16 items-center justify-between" aria-label="Principal">
        <a
          href="#inicio"
          className="display text-xl"
          style={{ fontVariationSettings: '"opsz" 36, "SOFT" 100' }}
          onClick={() => setOpen(false)}
        >
          Franco Di Iorio<span className="text-clay">.</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.slice(1).map(({ id, label }, index) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`group relative text-sm transition-colors ${
                  active === id ? "text-ink" : "text-ink-500 hover:text-ink"
                }`}
              >
                <span className="mr-1 font-mono text-[10px] text-clay">0{index + 1}</span>
                {label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-ink transition-all duration-300 ${
                    active === id ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <a
          href={profile.cv}
          download="Franco Di Iorio - CV 2026.pdf"
          className="hidden rounded-full border border-ink/20 px-4 py-1.5 text-sm text-ink transition hover:border-ink hover:bg-ink hover:text-paper md:inline-block"
        >
          Descargar CV
        </a>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full text-ink ring-1 ring-ink/15 md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-paper transition duration-300 md:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <ul className="container flex flex-col pb-10 pt-4">
          {navLinks.map(({ id, label }, index) => (
            <li key={id} className="border-b border-ink/10">
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className={`flex items-baseline gap-4 py-4 font-display text-3xl ${
                  active === id ? "text-ink" : "text-ink-500"
                }`}
              >
                <span className="font-mono text-xs text-clay">0{index}</span>
                {label}
              </a>
            </li>
          ))}
          <li className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={profile.cv} download="Franco Di Iorio - CV 2026.pdf" tabIndex={open ? 0 : -1} className="btn-primary">
              Descargar CV
            </a>
            <a href={profile.socials.github} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="link text-sm text-ink">
              GitHub
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="link text-sm text-ink">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
