import { ArrowDown, ArrowUpRight, CalendarDays, LayoutTemplate, Package, Sparkles } from "lucide-react";
import { WhatsAppForm } from "@/components/WhatsAppForm";
import { Navbar } from "@/components/Navbar";
import { MobileNav } from "@/components/MobileNav";
import { ProjectGallery, type GalleryProject } from "@/components/ProjectGallery";
import { siteConfig } from "@/data/site";
import { existsSync } from "node:fs";
import path from "node:path";

const services = [
  {
    title: "Páginas para negocios",
    description: "Mostrá lo que ofrecés y recibí pedidos. Por ejemplo, una tienda de frutos secos con catálogo online.",
    Icon: LayoutTemplate,
  },
  {
    title: "Turnos y reservas",
    description: "Organizá horarios, alumnos y pagos. Por ejemplo, para tus clases de pádel.",
    Icon: CalendarDays,
  },
  {
    title: "Sistemas a medida",
    description: "Llevá el stock, las ventas y los cobros de tu negocio en un solo lugar. Por ejemplo, un panel para controlar el inventario de un comercio.",
    Icon: Package,
  },
  {
    title: "¿Todavía no sabés qué necesitás?",
    description: "Contame qué te gustaría mejorar y vemos qué solución tiene sentido para tu negocio.",
    Icon: Sparkles,
    contact: true,
  },
];

const taoGallery: GalleryProject = {
  title: "TAO Frutos Secos",
  about: "TAO es la tienda online que desarrollé para mi propio negocio. Reúne el catálogo, el carrito y los pedidos en un recorrido pensado para comprar desde el celular",
  screenshots: [
    { src: "/proyectos/tao/portada.jpg", alt: "Portada de TAO Frutos Secos", description: "Portada de la tienda." },
    { src: "/proyectos/tao/catalogo.jpg", alt: "Catálogo de TAO Frutos Secos", description: "Catálogo de productos." },
    { src: "/proyectos/tao/carrito.jpg", alt: "Carrito de TAO Frutos Secos", description: "Carrito de compras." },
  ],
};

const primaryLink = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-center font-bold text-slate-950 hover:bg-teal-200";
const secondaryLink = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-500 px-5 py-3 text-center font-semibold text-[#F1F4F6] hover:bg-slate-700";

export default function Home() {
  const hasTaoScreenshots = taoGallery.screenshots.every(({ src }) => existsSync(path.join(process.cwd(), "public", src.slice(1))));
  return (
    <>
      <main id="contenido">
      <section id="inicio" className="mobile-screen flex flex-col scroll-mt-2">
      <Navbar />
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 sm:px-8">
      <div className="flex flex-1 flex-col justify-center py-10 sm:pb-16 sm:pt-16 lg:pt-24">
        <div className="max-w-3xl">
          <h1 className="text-[clamp(2.25rem,7vw,4.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#F1F4F6]">
            Hago páginas web y sistemas para tu negocio
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-xl">
            Mostrá tus productos, organizá tus turnos o llevá el control de tus ventas desde el celular.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            Soy {siteConfig.name}, técnico universitario en programación de Mendoza. Diseño soluciones claras para que tu negocio trabaje mejor.
          </p>
        </div>
        <div className="mt-7 max-w-3xl">
          <a href="#proyectos" className={`${primaryLink} w-full sm:w-auto`}>
            Ver trabajos
            <ArrowDown aria-hidden="true" className="size-4 shrink-0" />
          </a>
        </div>
      </div>
      </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
      <section id="servicios" className="mobile-screen border-t border-slate-700 py-10 sm:py-14" aria-labelledby="servicios-titulo">
        <h2 id="servicios-titulo" className="mb-5 text-2xl font-bold text-[#F1F4F6] sm:text-3xl">¿Qué necesitás para tu negocio?</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, description, Icon, contact }) => (
            <li key={title} className="rounded-2xl border border-slate-700 bg-[#19212B] p-5">
              <Icon aria-hidden="true" className="mb-3 size-6 text-teal-300" />
              <h3 className="text-lg font-bold text-[#F1F4F6]">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-300">{description}</p>
              {contact && <a href="#contacto" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-teal-300 hover:text-teal-200 hover:underline">Ir a contacto <ArrowDown aria-hidden="true" className="ml-1 size-4" /></a>}
            </li>
          ))}
        </ul>
      </section>
      <section id="proyectos" className="mobile-screen border-t border-slate-700 py-10 sm:py-14" aria-labelledby="proyectos-titulo">
        <h2 id="proyectos-titulo" className="mb-5 text-2xl font-bold text-[#F1F4F6] sm:text-3xl">Trabajos que hice</h2>
        <article className="rounded-2xl border border-slate-700 bg-[#19212B] p-5 sm:p-8">
          <h3 className="text-xl font-bold text-[#F1F4F6] sm:text-2xl">TAO Frutos Secos</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
            La tienda online que desarrollé para mi propio negocio, con catálogo, carrito y pedidos desde el celular.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
          <a href="https://taofrutossecos.com.ar/" className={secondaryLink}>
            Ver tienda <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
          {hasTaoScreenshots && <ProjectGallery project={taoGallery} buttonClassName={secondaryLink} />}
          </div>
        </article>
      </section>

      <section id="contacto" className="mobile-screen py-10 sm:py-14" aria-labelledby="contacto-titulo">
        <div className="rounded-2xl border border-teal-300/30 bg-[#19212B] p-5 sm:p-8">
        <h2 id="contacto-titulo" className="text-2xl font-bold text-[#F1F4F6] sm:text-3xl">Contame qué necesitás</h2>
        <p className="mt-3 max-w-xl leading-relaxed text-slate-300">
          Soy {siteConfig.name}, técnico universitario en programación de Mendoza. Escribime y contame cómo trabajás hoy y qué te gustaría resolver.
        </p>
        <p className="mt-3 max-w-xl leading-relaxed text-slate-300">Después de escribir, conversamos sobre tu idea y lo que necesitás para el proyecto.</p>
        <WhatsAppForm buttonClassName={primaryLink} />
        </div>
      </section>
      </div>
      </main>
      <MobileNav />
    </>
  );
}
