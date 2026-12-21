export interface SectionBlueprint {
    id: string;
    anchor: string;
    label: string;
    goal: string;
    mediaBrief: string;
};

export const LANDING_BLUEPRINT: SectionBlueprint[] = [
  {
    id: "hero",
    anchor: "#inicio",
    label: "Portada",
    goal: "Comunicar muebles a medida en San Juan, propuesta de valor y acceso directo a consulta por WhatsApp.",
    mediaBrief: "Foto o render de cocina/placard moderno a medida, buena luz natural, encuadre horizontal.",
  },
  {
    id: "servicios",
    anchor: "#servicios",
    label: "Servicios",
    goal: "Mostrar rubros principales (cocinas, placares, vestidores, vanitorys y muebles a medida).",
    mediaBrief: "Tomas limpias de cada tipo de mueble y detalle de terminaciones/herrajes.",
  },
  {
    id: "trabajos",
    anchor: "#trabajos",
    label: "Trabajos",
    goal: "Generar confianza con galería de proyectos realizados y en proceso.",
    mediaBrief: "Fotos reales de obras entregadas y procesos de taller/instalación.",
  },
  {
    id: "proceso",
    anchor: "#proceso",
    label: "Cómo trabajamos",
    goal: "Explicar en pasos simples cómo es pedir medida, presupuesto, fabricación e instalación.",
    mediaBrief: "Iconografía simple o fotos de medición, diseño y colocación.",
  },
  {
    id: "opiniones",
    anchor: "#opiniones",
    label: "Opiniones",
    goal: "Sumar testimonios reales de clientes (se activa cuando haya reseñas confirmadas).",
    mediaBrief: "Opcional: fotos de ambientes terminados asociados a cada testimonio.",
  },
  {
    id: "contacto",
    anchor: "#contacto",
    label: "Contacto",
    goal: "Facilitar el contacto directo por correo, Instagram y WhatsApp, con reuniones privadas con cita previa (sin exponer el lugar físico).",
    mediaBrief: "Sin foto de ubicación: el espacio no está abierto al público.",
  },
];

export const WHATSAPP_CONFIG = {
  phone: "2645500084",
  brandName: "Roma Amoblamiento",
  modalTitle: "¡Gracias por escribirnos!",
  modalSubtitle: "¿Qué consulta querés hacernos por WhatsApp? Completá tus datos y te abrimos el chat listo para enviar.",
  submitLabel: "Ir a WhatsApp con mi consulta",
};

export function buildWhatsAppMessage(clientName: string, consultation: string): string {
  const cleanName = clientName.trim() || "un visitante";
  const cleanConsultation = consultation.trim() || "una consulta sobre muebles a medida";

  // Texto que le llega a Roma Amoblamiento por WhatsApp
  return `Hola, soy ${cleanName}, vengo de la web y tengo ${cleanConsultation}.`;
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

// Datos de contacto de la sección "Contacto".
// TODO: confirmar el correo y el WhatsApp definitivos.
export const CONTACT_CONFIG = {
  email: "",
  instagram: "roma.amoblamiento",
  instagramUrl: "https://instagram.com/roma.amoblamiento",
  whatsapp: WHATSAPP_CONFIG.phone,
};