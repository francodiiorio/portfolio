"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/portfolio";
import { CloseIcon, MenuIcon } from "./Icons";
import ThemeToggle from "./ThemeToggle";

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
        scrolled || open ? "border-b-2 border-ink/10 bg-paper/90 backdrop-blur-md" : "border-b-2 border-transparent"
      }`}
    >
      <nav className="container flex h-16 items-center justify-between gap-4" aria-label="Principal">
        <a href="#inicio" className="group flex items-baseline gap-1.5" onClick={() => setOpen(false)}>
          <span className="font-hand text-[2rem] font-bold leading-none text-ink transition-transform group-hover:-rotate-3">
            Franco
          </span>
          <span className="hidden font-display text-sm font-semibold text-pencil sm:inline">Di Iorio</span>
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.slice(1).map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`text-[15px] font-medium transition-colors ${
                  active === id ? "highlight text-ink" : "text-graphite hover:text-ink"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={profile.cv}
            download="Franco Di Iorio - CV 2026.pdf"
            className="btn-secondary hidden px-4 py-2 md:inline-flex"
          >
            CV
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-sheet text-ink md:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`ruled absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-paper transition duration-300 md:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <span className="absolute inset-y-0 left-3 w-0.5 bg-margin/50" aria-hidden />
        <ul className="container flex flex-col gap-2 pb-10 pt-6">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className={`title inline-block py-2 text-4xl ${active === id ? "highlight" : ""}`}
              >
                {label}
              </a>
            </li>
          ))}
          <li className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={profile.cv} download="Franco Di Iorio - CV 2026.pdf" tabIndex={open ? 0 : -1} className="btn-primary">
              Descargar CV
            </a>
            <a href={profile.socials.github} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="link">
              GitHub
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="link">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
