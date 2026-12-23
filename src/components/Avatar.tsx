"use client";

import { useEffect, useRef, useState } from "react";
import { CoffeeIcon } from "./Icons";

const greetings = [
  "¡Hola!",
  "¿Un café?",
  "Funciona en mi máquina™",
  "git push y a dormir",
  "¿Arrancamos un proyecto?",
];

const terminalScript = [
  { command: "whoami", output: "franco · full stack dev" },
  { command: "cat stack.txt", output: ".net · angular · react · azure" },
  { command: "uptime", output: "cafés: 3 · bugs: 0" },
];

// Todas las posiciones están en % de la ilustración original (2448×2064).
const LAPTOP = "polygon(50% 37.8%, 72.9% 51.2%, 64.1% 73.4%, 44.4% 65.3%, 40.4% 57.1%)";

const lineArt: React.CSSProperties = {
  WebkitMaskImage: "url(/perfil2.png)",
  maskImage: "url(/perfil2.png)",
  WebkitMaskSize: "100% 100%",
  maskSize: "100% 100%",
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

export default function Avatar() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [greeting, setGreeting] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  // Inclina la escena hacia el puntero (solo con mouse y si no se pidió reducir movimiento).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - (rect.left + rect.width / 2)) / window.innerWidth;
        const y = (event.clientY - (rect.top + rect.height / 2)) / window.innerHeight;
        stage.style.setProperty("--tilt-x", `${Math.max(-1, Math.min(1, x * 2)) * 7}deg`);
        stage.style.setProperty("--tilt-y", `${Math.max(-1, Math.min(1, y * 2)) * -7}deg`);
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reducedMotion]);

  return (
    <div className="relative mx-auto w-full max-w-[20rem] [container-type:inline-size] sm:max-w-md lg:max-w-none">
      <div ref={stageRef} className="relative aspect-square [perspective:1200px]">
        {/* Fondo: disco terracota suave y una órbita punteada que gira muy lento. */}
        <div className="absolute inset-[8%] rounded-full bg-marker/40 dark:bg-pen/[0.14]" />
        <div className="absolute inset-[1%] animate-spin-slower rounded-full border-2 border-dashed border-pen/25">
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-margin" />
        </div>

        <div
          className="absolute inset-0 transition-transform duration-300 ease-out [transform-style:preserve-3d]"
          style={{ transform: "rotateY(var(--tilt-x, 0deg)) rotateX(var(--tilt-y, 0deg))" }}
        >
          <button
            type="button"
            onClick={() => setGreeting((value) => (value + 1) % greetings.length)}
            aria-label="Saludar a Franco"
            className="group absolute inset-x-0 bottom-0 aspect-[2448/2064] cursor-pointer rounded-none [transform-style:preserve-3d] focus-visible:ring-0 focus-visible:ring-offset-0"
          >
            <span className="absolute inset-0 animate-float [transform-style:preserve-3d]">
              {/* Tapa de la laptop. */}
              <span className="absolute inset-0 bg-sheet" style={{ clipPath: LAPTOP }} />

              {/* Trazo en tinta, usando la ilustración como máscara. */}
              <span className="absolute inset-0 bg-ink" style={lineArt} />

              {/* Stickers pegados en la laptop. */}
              <span className="absolute inset-0 [transform:translateZ(24px)]">
                <span className="absolute left-[50%] top-[44%] origin-center rotate-[27deg] rounded-full bg-margin px-[0.9cqw] py-[0.35cqw] font-mono text-[3.2cqw] font-medium leading-none text-white shadow-md transition-transform group-hover:rotate-[20deg]">
                  {"</>"}
                </span>
                <span className="absolute left-[59.5%] top-[55%] grid h-[6.4cqw] w-[6.4cqw] origin-center rotate-[19deg] place-items-end rounded-[1cqw] bg-[#3178c6] p-[0.6cqw] font-sans text-[2.4cqw] font-bold leading-none text-white shadow-md transition-transform group-hover:rotate-[30deg]">
                  TS
                </span>
                <span className="absolute left-[49%] top-[56%] grid h-[7.6cqw] w-[7.6cqw] origin-center -rotate-[8deg] place-items-center rounded-full bg-[#f5e9c8] text-[#6f4e37] shadow-md ring-[0.4cqw] ring-white transition-transform group-hover:-rotate-[20deg]">
                  <CoffeeIcon className="h-[4.4cqw] w-[4.4cqw]" />
                </span>
              </span>

              {/* Destello del guiño. */}
              <span className="absolute left-[34.5%] top-[9%] text-[4cqw] leading-none text-pen [transform:translateZ(30px)]">
                <span className="block animate-twinkle">✦</span>
              </span>
              <span className="absolute left-[31.5%] top-[16%] text-[2.2cqw] leading-none text-pen [transform:translateZ(30px)]">
                <span className="block animate-twinkle [animation-delay:0.8s]">✦</span>
              </span>
            </span>

            {/* Globo de diálogo: cambia de frase con cada click. */}
            <span className="absolute left-[60%] top-[1%] [transform:translateZ(60px)]" aria-live="polite">
              <span
                key={greeting}
                className="relative block animate-pop whitespace-nowrap rounded-2xl rounded-bl-sm border-2 border-ink bg-sheet px-[2.4cqw] py-[0.8cqw] font-hand text-[4.6cqw] font-bold leading-tight text-ink shadow-[3px_3px_0_0_rgb(var(--ink))]"
              >
                {greetings[greeting]}
              </span>
              <span className="mt-[1cqw] block text-left font-hand text-[3cqw] text-pencil opacity-0 transition-opacity group-hover:opacity-100">
                click para otra
              </span>
            </span>
          </button>
        </div>
      </div>

      <MiniTerminal animated={!reducedMotion} />
    </div>
  );
}

function MiniTerminal({ animated }: { animated: boolean }) {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const [showOutput, setShowOutput] = useState(false);

  useEffect(() => {
    if (!animated) return;
    const { command } = terminalScript[step];
    let index = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const typeNext = () => {
      index += 1;
      setTyped(command.slice(0, index));
      if (index < command.length) {
        timeout = setTimeout(typeNext, 70 + Math.random() * 60);
      } else {
        timeout = setTimeout(() => {
          setShowOutput(true);
          timeout = setTimeout(() => {
            setTyped("");
            setShowOutput(false);
            setStep((value) => (value + 1) % terminalScript.length);
          }, 2600);
        }, 350);
      }
    };
    timeout = setTimeout(typeNext, 600);
    return () => clearTimeout(timeout);
  }, [animated, step]);

  const current = terminalScript[step];

  return (
    <div className="absolute -left-10 top-[34%] hidden w-[12rem] overflow-hidden rounded-lg border-2 border-ink bg-[#1b1e27] font-mono text-[11px] text-[#ece8dd] shadow-[4px_4px_0_0_rgb(var(--pen))] sm:block lg:-left-6">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 text-[10px] text-white/50">
        <span>~/franco</span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#f07a6e]" />
      </div>
      <div className="space-y-1 px-3 py-2.5" aria-hidden>
        {animated ? (
          <>
            <p className="text-[#ece8dd]">
              <span className="text-[#9db8ff]">❯</span> {typed}
              {!showOutput && <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-blink bg-[#9db8ff]" />}
            </p>
            <p className={`text-white/60 transition-opacity duration-300 ${showOutput ? "opacity-100" : "opacity-0"}`}>
              {current.output}
            </p>
          </>
        ) : (
          terminalScript.slice(0, 2).map((line) => (
            <div key={line.command}>
              <p className="text-[#ece8dd]">
                <span className="text-[#9db8ff]">❯</span> {line.command}
              </p>
              <p className="text-white/60">{line.output}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
