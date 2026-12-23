import type { Config } from "tailwindcss";

// Cada color sale de una variable CSS (ver globals.css), así el modo oscuro los cambia todos.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2.5rem" },
      screens: { "2xl": "1180px" },
    },
    extend: {
      colors: {
        paper: v("paper"), // la hoja
        sheet: v("sheet"), // fichas, fotos y tarjetas apoyadas sobre la hoja
        ink: v("ink"), // títulos
        graphite: v("graphite"), // texto corrido
        pencil: v("pencil"), // texto secundario
        pen: v("pen"), // birome azul: notas a mano
        margin: v("margin"), // línea roja del margen del cuaderno
        marker: v("marker"), // resaltador
        coffee: "#6f4e37",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "1", transform: "scale(1) rotate(0deg)" },
          "50%": { opacity: "0.25", transform: "scale(0.6) rotate(45deg)" },
        },
        pop: {
          "0%": { opacity: "0", transform: "translateY(8px) scale(0.85)" },
          "60%": { opacity: "1", transform: "translateY(-2px) scale(1.04)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        blink: {
          "0%, 50%": { opacity: "1" },
          "50.01%, 100%": { opacity: "0" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 7s ease-in-out infinite",
        twinkle: "twinkle 2.4s ease-in-out infinite",
        pop: "pop 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
        blink: "blink 1s step-end infinite",
        wiggle: "wiggle 0.5s ease-in-out",
      },
    },
  },
  plugins: [],
};
export default config;
