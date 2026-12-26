"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["inicio", ...navLinks.map((link) => link.id)].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-paper transition-colors duration-300 ${
        scrolled && !open ? "border-line" : "border-transparent"
      }`}
    >
      <nav aria-label="Principal" className="shell flex h-[4.5rem] items-center justify-between">
        <a href="#inicio" onClick={() => setOpen(false)} className="text-lg font-semibold tracking-[-0.02em] text-ink">
          {profile.name}
        </a>

        <div className="flex items-center gap-2 lg:gap-8">
          <ul className="hidden gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className={`relative py-2 text-base transition-colors after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500 after:ease-out hover:text-ink ${
                    active === link.id ? "text-ink after:scale-x-100" : "text-muted after:scale-x-0"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <a
            href={profile.cv}
            download="Franco Di Iorio - CV 2026.pdf"
            className="btn hidden h-11 bg-ink text-paper hover:bg-wine hover:text-white sm:inline-flex"
          >
            Descargar CV
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu"
            className="-mr-2 h-11 px-2 text-base font-medium text-ink lg:hidden"
          >
            {open ? "Cerrar" : "Menú"}
          </button>
        </div>
      </nav>

      <div
        id="menu"
        className={`absolute inset-x-0 top-full flex h-[calc(100dvh-4.5rem)] flex-col justify-between overflow-y-auto bg-paper pb-8 pt-6 transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="shell">
          {navLinks.map((link) => (
            <li key={link.id} className="border-b border-line">
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="block py-5 text-4xl font-medium tracking-[-0.03em] text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="shell">
          <a href={profile.cv} download="Franco Di Iorio - CV 2026.pdf" className="btn w-full bg-ink text-paper">
            Descargar CV
          </a>
        </div>
      </div>
    </header>
  );
}
