import { profile } from "@/data/portfolio";
import { CoffeeStain } from "./Doodles";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-ink/10 py-10">
      <CoffeeStain className="absolute -right-10 -top-16 w-48 -rotate-12 opacity-70 dark:opacity-35" />
      <div className="container relative flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <p className="font-hand text-2xl text-pen">hecho a mano (y con mucho café) en Buenos Aires</p>
        <p className="text-sm text-pencil">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
