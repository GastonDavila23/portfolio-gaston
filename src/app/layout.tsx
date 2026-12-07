import type { Metadata } from "next";
import "./globals.css";
import { portfolioUrl } from "@/data/site";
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
      <body className="min-h-screen bg-[#10151C] font-sans text-[#F1F4F6] antialiased [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-teal-300">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded focus:bg-[#19212B] focus:px-4 focus:py-3">
          Saltar al contenido
        </a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
