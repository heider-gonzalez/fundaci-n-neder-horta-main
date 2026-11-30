export const WHATSAPP_NUMBER = "573053024268";
export const WHATSAPP_DISPLAY = "305 302 4268";
export const ADDRESS = "Barrio Nuevo Bosque, 3ra Etapa, Manzana 1, Lote 34, Cartagena, Colombia";
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

export function whatsappLink(message = "Hola, quiero conocer más sobre la Fundación Neder Horta.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { id: "inicio", label: "Inicio" },
  { id: "nosotros", label: "Nosotros" },
  { id: "neder-horta", label: "Neder Horta" },
  { id: "programas", label: "Programas" },
  { id: "actividades", label: "Actividades" },
  { id: "galeria", label: "Galería" },
  { id: "ayudar", label: "Cómo ayudar" },
  { id: "contacto", label: "Contacto" },
] as const;

// Social profiles: replace "#" with the foundation's real profile URLs when confirmed.
export const SOCIALS = [
  { name: "Instagram", href: "#" },
  { name: "Facebook", href: "#" },
  { name: "TikTok", href: "#" },
] as const;
