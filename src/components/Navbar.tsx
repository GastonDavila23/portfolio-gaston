import Image from "next/image";
import { siteConfig } from "@/data/site";

export function Navbar() {
  return (
    <header className="border-b border-slate-700">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
        <a href="#inicio" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#F1F4F6] sm:text-base">
          <Image src="/logo.png" alt="" width={32} height={32} className="size-8 shrink-0 object-contain" />
          {siteConfig.name}
        </a>
        <nav className="hidden items-center gap-6 sm:flex" aria-label="Navegación principal">
          <a href="#servicios" className="inline-flex min-h-11 items-center text-slate-300 hover:text-teal-300">Servicios</a>
          <a href="#proyectos" className="inline-flex min-h-11 items-center text-slate-300 hover:text-teal-300">Trabajos</a>
        </nav>
        <a href="#contacto" className="hidden min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-teal-300 hover:underline sm:inline-flex sm:text-base">
          Contacto
        </a>
      </div>
    </header>
  );
}
