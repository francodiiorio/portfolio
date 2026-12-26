"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> };
};

/**
 * Alterna entre modo claro y oscuro, y recuerda la elección.
 * El tema nuevo se abre en un círculo que nace del botón; donde el navegador no lo soporta
 * (o la persona pidió menos movimiento), el cambio es inmediato.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [dark, setDark] = useState<boolean | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const run = useRef(0);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const apply = (next: boolean) => {
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Sin almacenamiento disponible: el cambio vale solo para esta visita.
    }
    setDark(next);
  };

  const toggle = async () => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    const doc = document as ViewTransitionDocument;

    if (!button.current || !doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply(next);
      return;
    }

    const { left, top, width, height } = button.current.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    // Hasta la esquina más lejana, con un margen por las barras del navegador en el celular.
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 1.1;

    // Sin transiciones de color mientras dura: dentro del círculo el tema nuevo ya está completo.
    const current = ++run.current;
    root.classList.add("theme-switching");

    try {
      const transition = doc.startViewTransition(() => flushSync(() => apply(next)));
      transition.ready
        .then(() =>
          root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 950, easing: "cubic-bezier(0.6, 0, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
          ),
        )
        .catch(() => {}); // Otro clic la interrumpió: el tema igual queda aplicado.
      await transition.finished;
    } finally {
      if (run.current === current) root.classList.remove("theme-switching");
    }
  };

  const label = dark === null ? "Cambiar tema" : dark ? "Usar modo claro" : "Usar modo oscuro";

  return (
    <button
      ref={button}
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`grid h-11 w-11 place-items-center text-ink ${className}`}
    >
      {/* Media luna de contraste: gira media vuelta según el tema. */}
      <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-500 ease-out dark:rotate-180" aria-hidden>
        <circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 3.8a8.2 8.2 0 0 1 0 16.4Z" fill="currentColor" />
      </svg>
    </button>
  );
}
