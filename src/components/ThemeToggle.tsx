"use client";

import { useEffect, useState } from "react";

/** Prende y apaga "la luz": alterna el modo oscuro y lo recuerda. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Sin almacenamiento disponible: el cambio vale solo para esta visita.
    }
    setDark(next);
  };

  const label = dark === null ? "Cambiar tema" : dark ? "Prender la luz (modo claro)" : "Apagar la luz (modo oscuro)";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`group relative grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-sheet text-ink transition hover:-rotate-12 ${className}`}
    >
      {/* Sol para el modo claro, luna para el oscuro (lo decide la clase .dark, sin parpadeo). */}
      <svg viewBox="0 0 24 24" className="h-5 w-5 dark:hidden" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
      </svg>
      <svg viewBox="0 0 24 24" className="hidden h-5 w-5 dark:block" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        <path d="M17 3.5v2.5M15.75 4.75h2.5" />
      </svg>
      <span className="pointer-events-none absolute right-0 top-full mt-2 whitespace-nowrap font-hand text-xl text-pen opacity-0 transition-opacity group-hover:opacity-100">
        <span className="dark:hidden">apagá la luz</span>
        <span className="hidden dark:inline">prendé la luz</span>
      </span>
    </button>
  );
}
