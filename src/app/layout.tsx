import type { Metadata } from "next";
import "./globals.css";
import { portfolioUrl } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const title = "Gastón Dávila | Páginas web y sistemas para negocios";
const description = "Páginas web, catálogos, turnos y sistemas a medida para negocios. Contactá a Gastón Dávila por WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(portfolioUrl),
  alternates: { canonical: portfolioUrl },
  title,
  description,
  openGraph: { title, description, url: portfolioUrl, locale: "es_AR", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <body className="min-h-screen bg-slate-950 font-sans text-slate-100 antialiased [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-teal-300">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded focus:bg-slate-900 focus:px-4 focus:py-3">
          Saltar al contenido
        </a>
        <Navbar />
        <main id="contenido" className="mx-auto max-w-6xl px-4 sm:px-8">
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
