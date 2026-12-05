export interface CVConfig {
  url: string;
  filename: string;
  label: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  cv: CVConfig;
}

export const siteConfig: SiteConfig = {
  name: "Gastón Dávila",
  role: "Full Stack Developer",
  cv: {
    url: "/gaston-davila-cv.pdf",
    filename: "gaston-davila-cv.pdf",
    label: "Curriculum",
  },
};

export const portfolioUrl = "https://www.gastondavila.com.ar/";
export const whatsappContactUrl = "https://wa.me/5492616948318";

export function getWhatsAppMessage(name: string) {
  const visitorName = name.trim();
  const introduction = visitorName ? ` Soy ${visitorName}.` : "";
  return `Hola, Gastón.${introduction} Vi tu web y quería consultarte por un proyecto para mi negocio.`;
}
