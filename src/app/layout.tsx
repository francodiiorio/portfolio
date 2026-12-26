import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/portfolio";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

// En Vercel se usa el dominio de producción del proyecto, así las vistas previas de los links no quedan rotas.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : profile.siteUrl;

const description =
  "Desarrollador Full Stack en Buenos Aires, especializado en .NET, Angular, React y Azure. Aplicaciones web, móviles y soluciones de IA generativa de punta a punta.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name}, ${profile.role}`,
    template: `%s, ${profile.name}`,
  },
  description,
  authors: [{ name: profile.name, url: profile.socials.github }],
  keywords: ["Franco Di Iorio", "Full Stack", ".NET", "C#", "Angular", "React", "TypeScript", "Azure", "IA generativa", "Portfolio"],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: profile.name,
    title: `${profile.name}, ${profile.role}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name}, ${profile.role}`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#131112" },
  ],
};

// Aplica el tema guardado (o el del sistema) antes de pintar, para que no parpadee.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={sans.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{".reveal,.media,.media .shot,.rule::before{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
