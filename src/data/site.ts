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
const whatsappNumber = "5492616948318";
const whatsappMessage = "Hola, Gastón. Vi tu web y quería consultarte por un proyecto para mi negocio.";

export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
