import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Profile from "@/components/Profile";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <a
        href="#experiencia"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Saltar al contenido
      </a>
      <Header />
      <main>
        <Hero />
        <Experience />
        <Work />
        <Profile />
        <Contact />
      </main>
    </>
  );
}
