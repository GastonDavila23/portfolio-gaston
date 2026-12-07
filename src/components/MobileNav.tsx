"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "inicio", label: "Inicio" },
  { id: "servicios", label: "Servicios" },
  { id: "proyectos", label: "Trabajos" },
  { id: "contacto", label: "Contacto" },
];

export function MobileNav() {
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const update = () => {
      const marker = window.innerHeight * 0.35;
      let current = "inicio";
      for (const { id } of links) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= marker) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <nav aria-label="Navegación móvil" className="mobile-nav fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-full border border-slate-600 bg-[#19212B] p-1 shadow-xl sm:hidden">
      {links.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className={`flex min-h-11 min-w-0 flex-1 items-center justify-center rounded-full px-1 text-xs font-semibold ${active === id ? "bg-teal-300 text-slate-950" : "text-slate-200"}`}>
          {label}
        </a>
      ))}
    </nav>
  );
}
