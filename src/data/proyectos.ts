// src/data/proyectos.ts
// Proyectos de la galería de trabajos.
// TODO: reemplazar los placeholders "art" por fotos reales ({ kind: "image", src, alt })
// cuando estén disponibles las imágenes de cada obra.

export type ArtTone = "ink" | "brown" | "cream";
export type ArtVariant = "cocina" | "placard" | "vestidor" | "vanitory" | "mueble";
export type ArtView = "elevacion" | "planta" | "axonometrico" | "detalle";

export type ProjectMedia =
  | { kind: "art"; variant: ArtVariant; view: ArtView; tone: ArtTone }
  | { kind: "image"; src: string; alt: string };

export interface Proyecto {
  id: string;
  index: string;
  title: string;
  titleAccent: string;
  category: string;
  year: string;
  location: string;
  summary: string;
  description: string[];
  specs: { label: string; value: string }[];
  cover: ProjectMedia;
  images: ProjectMedia[];
  layout: "wide" | "tall" | "half";
}

export const PROYECTOS: Proyecto[] = [
  {
    id: "cocina-monocroma",
    index: "01",
    title: "Cocina",
    titleAccent: "monocroma",
    category: "Cocinas",
    year: "2024",
    location: "San Juan",
    summary:
      "Cocina integral con frentes laqueados y una paleta continua de principio a fin.",
    description: [
      "Un proyecto pensado para un ambiente amplio y luminoso, donde la continuidad de los frentes y la ausencia de tiradores mantienen la lectura limpia.",
      "La distribución combina alacenas, bajo mesada y torre de horno, con herrajes de cierre suave y una terminación mate de fácil mantenimiento.",
    ],
    specs: [
      { label: "Material", value: "MDF laqueado" },
      { label: "Terminación", value: "Mate" },
      { label: "Herrajes", value: "Cierre suave" },
      { label: "Superficie", value: "4,2 m lineales" },
    ],
    cover: { kind: "art", variant: "cocina", view: "elevacion", tone: "ink" },
    images: [
      { kind: "art", variant: "cocina", view: "planta", tone: "brown" },
      { kind: "art", variant: "cocina", view: "detalle", tone: "cream" },
      { kind: "art", variant: "cocina", view: "axonometrico", tone: "ink" },
    ],
    layout: "wide",
  },
  {
    id: "cocina-isla",
    index: "02",
    title: "Cocina con",
    titleAccent: "isla central",
    category: "Cocinas",
    year: "2023",
    location: "San Juan",
    summary:
      "Isla de trabajo y encuentro, con almacenamiento en ambos frentes.",
    description: [
      "La isla organiza el recorrido de la cocina y suma una superficie generosa para cocinar y compartir.",
      "Los frentes enchapados dialogan con la mesada clara, mientras el guardado se resuelve en cajones amplios y módulos de esquina.",
    ],
    specs: [
      { label: "Mesada", value: "Cuarzo" },
      { label: "Material", value: "Enchapado natural" },
      { label: "Herrajes", value: "Blum" },
      { label: "Medidas", value: "3,6 × 2,8 m" },
    ],
    cover: { kind: "art", variant: "cocina", view: "detalle", tone: "brown" },
    images: [
      { kind: "art", variant: "cocina", view: "elevacion", tone: "ink" },
      { kind: "art", variant: "cocina", view: "axonometrico", tone: "cream" },
      { kind: "art", variant: "cocina", view: "detalle", tone: "brown" },
    ],
    layout: "tall",
  },
  {
    id: "placard-continuo",
    index: "03",
    title: "Placard",
    titleAccent: "de piso a techo",
    category: "Placares",
    year: "2024",
    location: "San Juan",
    summary:
      "Frentes continuos que ordenan el ambiente y aprovechan cada centímetro.",
    description: [
      "Un placard de gran formato que resuelve el guardado de un dormitorio completo sin interrumpir la lectura de la pared.",
      "Puertas de piso a techo con apertura push y un interior organizado en barrales, estantes y cajonera.",
    ],
    specs: [
      { label: "Material", value: "MDF enchapado" },
      { label: "Terminación", value: "Satinada" },
      { label: "Herrajes", value: "Push" },
      { label: "Altura", value: "2,7 m" },
    ],
    cover: { kind: "art", variant: "placard", view: "axonometrico", tone: "ink" },
    images: [
      { kind: "art", variant: "placard", view: "planta", tone: "cream" },
      { kind: "art", variant: "placard", view: "detalle", tone: "brown" },
      { kind: "art", variant: "placard", view: "axonometrico", tone: "ink" },
    ],
    layout: "tall",
  },
  {
    id: "vestidor-madera",
    index: "04",
    title: "Vestidor",
    titleAccent: "en madera natural",
    category: "Vestidores",
    year: "2022",
    location: "San Juan",
    summary:
      "Un espacio de guardado a medida, con módulos abiertos y cajonera central.",
    description: [
      "El vestidor se diseñó como un ambiente propio: barrales a la vista, estantes iluminados y una cajonera central que ordena el recorrido.",
      "La madera natural aporta calidez y se combina con detalles metálicos oscuros en herrajes y soportes.",
    ],
    specs: [
      { label: "Material", value: "Roble natural" },
      { label: "Terminación", value: "Barniz mate" },
      { label: "Herrajes", value: "Correderas ocultas" },
      { label: "Superficie", value: "9 m²" },
    ],
    cover: { kind: "art", variant: "vestidor", view: "elevacion", tone: "cream" },
    images: [
      { kind: "art", variant: "vestidor", view: "elevacion", tone: "ink" },
      { kind: "art", variant: "vestidor", view: "planta", tone: "brown" },
      { kind: "art", variant: "vestidor", view: "detalle", tone: "cream" },
    ],
    layout: "wide",
  },
  {
    id: "vanitory-suspendido",
    index: "05",
    title: "Vanitory",
    titleAccent: "suspendido",
    category: "Vanitorys",
    year: "2025",
    location: "San Juan",
    summary:
      "Un mueble liviano que libera el piso y ordena el baño.",
    description: [
      "La línea suspendida del vanitory deja el piso libre y aliviana el ambiente.",
      "Cajones amplios, espejo con iluminación indirecta y una terminación sedosa que resiste el uso diario.",
    ],
    specs: [
      { label: "Material", value: "MDF laqueado" },
      { label: "Terminación", value: "Seda" },
      { label: "Herrajes", value: "Push" },
      { label: "Medidas", value: "1,4 m" },
    ],
    cover: { kind: "art", variant: "vanitory", view: "planta", tone: "brown" },
    images: [
      { kind: "art", variant: "vanitory", view: "elevacion", tone: "cream" },
      { kind: "art", variant: "vanitory", view: "planta", tone: "ink" },
      { kind: "art", variant: "vanitory", view: "axonometrico", tone: "brown" },
    ],
    layout: "half",
  },
  {
    id: "mueble-living",
    index: "06",
    title: "Mueble de TV",
    titleAccent: "a medida",
    category: "Muebles",
    year: "2023",
    location: "San Juan",
    summary:
      "Un frente de living que integra guardado, equipo y cables ocultos.",
    description: [
      "El mueble se extiende a lo largo del living y concentra el equipamiento audiovisual, libros y objetos.",
      "Un zócalo retirado y el pasaje interno de cables mantienen el frente limpio y ordenado.",
    ],
    specs: [
      { label: "Material", value: "MDF enchapado" },
      { label: "Terminación", value: "Natural" },
      { label: "Herrajes", value: "Push" },
      { label: "Medidas", value: "3,0 m" },
    ],
    cover: { kind: "art", variant: "mueble", view: "axonometrico", tone: "cream" },
    images: [
      { kind: "art", variant: "mueble", view: "elevacion", tone: "brown" },
      { kind: "art", variant: "mueble", view: "detalle", tone: "cream" },
      { kind: "art", variant: "mueble", view: "planta", tone: "ink" },
    ],
    layout: "half",
  },
];
