import { ArrowDown, ArrowUpRight, CalendarDays, LayoutTemplate, MessageCircle, Package } from "lucide-react";
import { personalInfo, projects } from "@/data/portfolio";
import { siteConfig, whatsappUrl } from "@/data/site";

const services = [
  {
    title: "Páginas para negocios",
    description: "Mostrá lo que ofrecés, compartí tu catálogo y recibí consultas o pedidos.",
    Icon: LayoutTemplate,
  },
  {
    title: "Turnos y reservas",
    description: "Organizá horarios, alumnos y pagos. Por ejemplo, para tus clases de pádel.",
    Icon: CalendarDays,
  },
  {
    title: "Sistemas a medida",
    description: "Llevá el stock, las ventas y los cobros de tu negocio en un solo lugar.",
    Icon: Package,
  },
];

const featuredWork = [
  {
    id: "proj-3",
    title: "RW Kiosco",
    description: "Un catálogo digital para que sus clientes vean los productos, armen un carrito y hagan pedidos.",
  },
  {
    id: "proj-2",
    title: "Gisela Pontoni",
    description: "Un sitio para presentar sus servicios y facilitar la solicitud de turnos.",
  },
  {
    id: "proj-1",
    title: "Sistema de inventario",
    description: "Un panel de uso interno para registrar productos, controlar el stock y llevar las ventas y los cobros.",
  },
];

const primaryLink = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-center font-bold text-slate-950 hover:bg-teal-200";
const secondaryLink = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 px-5 py-3 text-center font-semibold text-white hover:bg-slate-800";

export default function Home() {
  return (
    <>
      <section id="inicio" className="scroll-mt-6 pb-12 pt-10 sm:pb-16 sm:pt-16 lg:pt-24">
        <div className="max-w-3xl">
          <h1 className="text-[clamp(2.25rem,7vw,4.75rem)] font-extrabold leading-[1.08] tracking-tight text-white">
            Hago páginas web y sistemas para tu negocio
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-xl">
            Mostrá tus productos, organizá tus turnos o llevá el control de tus ventas desde el celular.
          </p>
          <div className="mt-7 flex flex-col gap-3 min-[440px]:flex-row">
            <a href={whatsappUrl} className={primaryLink}>
              <MessageCircle aria-hidden="true" className="size-5 shrink-0" />
              Escribime por WhatsApp
            </a>
            <a href="#proyectos" className={secondaryLink}>
              Ver trabajos
              <ArrowDown aria-hidden="true" className="size-4 shrink-0" />
            </a>
          </div>
        </div>
      </section>

      <section id="servicios" className="scroll-mt-6 border-t border-slate-700/70 py-10 sm:py-14" aria-labelledby="servicios-titulo">
        <h2 id="servicios-titulo" className="mb-5 text-2xl font-bold text-white sm:text-3xl">¿Qué necesitás para tu negocio?</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {services.map(({ title, description, Icon }) => (
            <li key={title} className="rounded-2xl border border-slate-700 bg-slate-900 p-5">
              <Icon aria-hidden="true" className="mb-3 size-6 text-teal-300" />
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-300">{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="proyectos" className="scroll-mt-6 border-t border-slate-700/70 py-10 sm:py-14" aria-labelledby="proyectos-titulo">
        <h2 id="proyectos-titulo" className="mb-5 text-2xl font-bold text-white sm:text-3xl">Trabajos que hice</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {featuredWork.map(({ id, title, description }) => {
            const project = projects.find((item) => item.id === id);
            const publicUrl = project?.isPrivate ? undefined : project?.demoUrl;

            return (
              <article key={id} className="flex flex-col rounded-2xl border border-slate-700 p-5">
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="mb-2 mt-2 flex-1 leading-relaxed text-slate-300">{description}</p>
                {publicUrl && (
                  <a href={publicUrl} className="inline-flex min-h-11 items-center gap-2 self-start font-semibold text-teal-300 hover:underline" aria-label={`Ver sitio de ${title}`}>
                    Ver sitio <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section id="contacto" className="mb-12 scroll-mt-6 rounded-2xl border border-teal-300/30 bg-slate-900 p-5 sm:p-8" aria-labelledby="contacto-titulo">
        <h2 id="contacto-titulo" className="text-2xl font-bold text-white sm:text-3xl">Contame qué necesitás</h2>
        <p className="mt-3 max-w-xl leading-relaxed text-slate-300">
          Soy {siteConfig.name}, técnico universitario en programación de Mendoza. Escribime y contame cómo trabajás hoy y qué te gustaría resolver.
        </p>
        <div className="mt-5 flex flex-col items-stretch gap-2 min-[440px]:flex-row min-[440px]:items-center min-[440px]:gap-5">
          <a href={whatsappUrl} className={primaryLink}>
            <MessageCircle aria-hidden="true" className="size-5 shrink-0" />
            Escribime por WhatsApp
          </a>
          <a href={`mailto:${personalInfo.email}`} className="inline-flex min-h-11 items-center justify-center font-semibold text-slate-200 hover:underline">
            Enviar correo
          </a>
        </div>
      </section>
    </>
  );
}
