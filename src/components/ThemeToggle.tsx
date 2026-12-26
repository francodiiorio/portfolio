"use client";

import { useEffect, useState } from "react";

/** Alterna entre modo claro y oscuro, y recuerda la elección. */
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

  const label = dark === null ? "Cambiar tema" : dark ? "Usar modo claro" : "Usar modo oscuro";

  return (
    <button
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
