import type { Config } from "tailwindcss";

// Cada color sale de una variable CSS (ver globals.css), así el modo oscuro los cambia todos.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  // Los efectos de hover solo existen donde hay mouse: en el celular no quedan "pegados" al tocar.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        paper: v("paper"),
        surface: v("surface"),
        line: v("line"),
        ink: v("ink"),
        body: v("body"),
        muted: v("muted"),
        accent: v("accent"),
        wine: "#5a1827",
        rose: "#f4e6e8",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
