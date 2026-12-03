export const WHATSAPP_NUMBER = "573053024268";
export const WHATSAPP_DISPLAY = "305 302 4268";
export const WHATSAPP_SECONDARY_NUMBER = "573157476984";
export const WHATSAPP_SECONDARY_DISPLAY = "315 747 6984";
export const EMAIL = "fundacionnederhorta33@gmail.com";
export const LEGAL_NAME = "Neder de Jesús Horta Arriete";
export const NIT = "902119860-2";
export const INSTAGRAM_URL = "https://www.instagram.com/fundacionnederhorta33/";
export const ADDRESS = "Barrio Nuevo Bosque, 3ra Etapa, Manzana 1, Lote 34, Cartagena, Colombia";
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

export function whatsappLink(
  message = "Hola, quiero conocer más sobre la Fundación Neder Horta.",
  number = WHATSAPP_NUMBER,
) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { id: "inicio", label: "Inicio" },
  { id: "nosotros", label: "Nosotros" },
  { id: "neder-horta", label: "Neder Horta" },
  { id: "programas", label: "Semilleros" },
  { id: "actividades", label: "Afiliaciones" },
  { id: "galeria", label: "Galería" },
  { id: "contacto", label: "Contacto" },
] as const;

// Social profiles: replace "#" with the foundation's real profile URLs when confirmed.
export const SOCIALS = [
  { name: "Instagram", href: INSTAGRAM_URL },
  { name: "Facebook", href: "#" },
  { name: "TikTok", href: "#" },
] as const;
