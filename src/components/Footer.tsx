import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-ink pb-10 text-paper/45">
      <div className="container">
        <div className="flex flex-col justify-between gap-3 border-t border-paper/10 pt-6 font-mono text-[11px] uppercase tracking-[0.14em] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>Diseñado y desarrollado en Buenos Aires</p>
        </div>
      </div>
    </footer>
  );
}
