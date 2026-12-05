import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-700/70 text-sm text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-5 px-4 py-3 sm:px-8">
        <p>{siteConfig.name} · Mendoza, Argentina</p>
        <a href={siteConfig.cv.url} className="inline-flex min-h-11 items-center hover:text-teal-300 hover:underline">
          Ver currículum
        </a>
      </div>
    </footer>
  );
}
