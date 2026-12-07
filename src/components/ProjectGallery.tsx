"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Screenshot = { src: string; alt: string; description: string };
export type GalleryProject = { title: string; about: string; screenshots: Screenshot[] };

export function ProjectGallery({ project, buttonClassName }: { project: GalleryProject; buttonClassName: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const triggerElement = trigger.current;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    root.classList.add("gallery-open");
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowLeft") setIndex((i) => (i - 1 + project.screenshots.length) % project.screenshots.length);
      if (event.key === "ArrowRight") setIndex((i) => (i + 1) % project.screenshots.length);
      if (event.key === "Tab") {
        const elements = dialog.current?.querySelectorAll<HTMLElement>('button, summary, a[href], [tabindex]:not([tabindex="-1"])');
        if (!elements?.length) return;
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = previousOverflow;
      root.classList.remove("gallery-open");
      triggerElement?.focus({ preventScroll: true });
    };
  }, [open, project.screenshots.length]);

  const move = (direction: number) => setIndex((i) => (i + direction + project.screenshots.length) % project.screenshots.length);
  const screenshot = project.screenshots[index];
  return <>
    <button ref={trigger} type="button" className={buttonClassName} onClick={() => { setIndex(0); setOpen(true); }}>Ver capturas</button>
    {open && screenshot && <div className="fixed inset-0 z-[60] grid place-items-center bg-[#10151C]/95 p-2 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="gallery-title" ref={dialog}>
      <div className="flex max-h-[calc(100dvh-1rem)] w-full max-w-3xl flex-col rounded-2xl border border-slate-600 bg-[#19212B] p-4 shadow-2xl">
        <div className="flex shrink-0 items-center justify-between gap-4"><h2 id="gallery-title" className="text-xl font-bold">{project.title}</h2><button ref={closeButton} type="button" onClick={() => setOpen(false)} className="min-h-11 rounded-lg px-3 font-semibold text-teal-300 hover:bg-slate-700">Cerrar</button></div>
        <div className="min-h-0 overflow-y-auto overscroll-contain">
          <div onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }} onTouchEnd={(event) => { if (touchStart.current !== null) { const delta = event.changedTouches[0].clientX - touchStart.current; if (Math.abs(delta) > 50) move(delta < 0 ? 1 : -1); touchStart.current = null; } }}>
            <Image src={screenshot.src} alt={screenshot.alt} width={900} height={1600} className="mt-2 max-h-[50dvh] w-full rounded-xl object-contain" />
          </div>
          <p className="mt-2 text-sm text-slate-300" aria-live="polite">{screenshot.description}</p>
          <div className="flex items-center justify-between gap-2"><button type="button" onClick={() => move(-1)} className="min-h-11 rounded-lg px-2 font-semibold hover:bg-slate-700">Anterior</button><span aria-live="polite" className="text-sm text-slate-300">{index + 1} de {project.screenshots.length}</span><button type="button" onClick={() => move(1)} className="min-h-11 rounded-lg px-2 font-semibold hover:bg-slate-700">Siguiente</button></div>
          <details className="border-t border-slate-600 pt-3"><summary className="cursor-pointer font-semibold text-teal-300">Sobre el proyecto</summary><p className="mt-2 text-sm leading-relaxed text-slate-300">{project.about}</p></details>
        </div>
      </div>
    </div>}
  </>;
}
