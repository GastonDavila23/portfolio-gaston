import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-8 border-t border-slate-700 text-sm text-slate-300">
      <div className="flex flex-wrap items-center justify-between gap-x-5 py-3">
        <p>{siteConfig.name} · Mendoza, Argentina</p>
        <a href={siteConfig.cv.url} className="inline-flex min-h-11 items-center hover:text-teal-300 hover:underline">
          Ver currículum
        </a>
      </div>
    </footer>
  );
}
