import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2.5rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        // Papel: fondos y superficies.
        paper: {
          DEFAULT: "#f4efe6",
          50: "#faf7f1",
          200: "#ebe4d6",
          300: "#ddd3c1",
        },
        // Tinta: texto y líneas.
        ink: {
          DEFAULT: "#17140f",
          800: "#2a251e",
          700: "#3d372e",
          500: "#6b6357",
          400: "#8c8476",
        },
        // Terracota: el único color de acento.
        clay: {
          DEFAULT: "#b4532a",
          dark: "#8e3f1e",
          light: "#e7c2aa",
          soft: "#f0ddcc",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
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
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 7s ease-in-out infinite",
        "spin-slower": "spin 60s linear infinite",
        twinkle: "twinkle 2.4s ease-in-out infinite",
        pop: "pop 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};
export default config;
