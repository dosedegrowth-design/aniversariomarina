export type Size = "P" | "M" | "G" | "GG";

export type Product = {
  slug: string;
  name: string;
  edition: string;
  year: string;
  badge?: string;
  price: number;
  originalPrice?: number;
  primary: string;
  secondary: string;
  accent: string;
  story: string;
  highlights: string[];
  sizes: Size[];
  category: "atual" | "retro" | "especial";
};

export const PRODUCTS: Product[] = [
  {
    slug: "brasil-i-2026",
    name: "Brasil I 2026/27",
    edition: "Versão Jogador",
    year: "2026",
    badge: "Lançamento",
    price: 159.99,
    originalPrice: 599.9,
    primary: "#FFD500",
    secondary: "#0A6A3B",
    accent: "#0E4FA8",
    story:
      "A camisa que vai pra Copa. Tecido com toque seco, recorte anatômico e o brasão bordado em alto-relevo. Pesada quando precisa, leve onde importa.",
    highlights: [
      "Tecido performance dry",
      "Brasão bordado 3D",
      "Numeração oficial inclusa",
    ],
    sizes: ["P", "M", "G", "GG"],
    category: "atual",
  },
  {
    slug: "brasil-ii-2026-jordan",
    name: "Brasil II 2026/27",
    edition: "Edição Jordan",
    year: "2026",
    badge: "Edição Limitada",
    price: 159.99,
    originalPrice: 599.9,
    primary: "#0E2A6B",
    secondary: "#FFD500",
    accent: "#FFFFFF",
    story:
      "Azul-marinho profundo, detalhes em ouro e o Jumpman no peito. A reverência de duas dinastias que mudaram o esporte.",
    highlights: [
      "Colaboração Jordan Brand",
      "Edição numerada",
      "Tag de autenticidade",
    ],
    sizes: ["P", "M", "G", "GG"],
    category: "atual",
  },
  {
    slug: "retro-1994-tetra",
    name: "Brasil 1994",
    edition: "Retrô Tetra",
    year: "1994",
    badge: "Mais vendida",
    price: 139.99,
    originalPrice: 459.9,
    primary: "#F4D03F",
    secondary: "#1E8449",
    accent: "#1B4F72",
    story:
      "Pasadena. Romário e Bebeto. O salto, o gol, o tetra. Essa é a camisa que voltou pra ficar — recriada fio a fio.",
    highlights: [
      "Recriação fiel ao original",
      "Algodão pesado 100%",
      "Patch comemorativo tetra",
    ],
    sizes: ["P", "M", "G", "GG"],
    category: "retro",
  },
  {
    slug: "retro-2002-penta",
    name: "Brasil 2002",
    edition: "Retrô Penta",
    year: "2002",
    badge: "Icônica",
    price: 149.99,
    originalPrice: 489.9,
    primary: "#FFC72C",
    secondary: "#006A4E",
    accent: "#FFFFFF",
    story:
      "Ronaldo, Rivaldo, Ronaldinho. Yokohama, 30 de junho. O penta veio com a camisa mais cobiçada do mundo — e agora, ela é sua.",
    highlights: [
      "Patch FIFA World Cup 2002",
      "Corte vintage",
      "Tag oficial Veste Copa",
    ],
    sizes: ["P", "M", "G", "GG"],
    category: "retro",
  },
  {
    slug: "edicao-cristo",
    name: "Edição Cristo",
    edition: "Especial Veste Copa",
    year: "2026",
    badge: "Exclusiva",
    price: 129.99,
    originalPrice: 399.9,
    primary: "#0B1F17",
    secondary: "#E9B948",
    accent: "#F5F1E6",
    story:
      "Verde profundo, Cristo Redentor sublimado no peito e detalhes em ouro velho. Não é uniforme, é manifesto.",
    highlights: [
      "Estampa sublimada premium",
      "Detalhes em ouro velho",
      "Edição numerada 1/500",
    ],
    sizes: ["P", "M", "G", "GG"],
    category: "especial",
  },
];

export function findProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function priceFmt(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function pixPrice(value: number): number {
  return value * 0.9;
}

export const COUPON_CODE = "VESTE10";
export const COUPON_RATE = 0.1;

export const QTY_STEP = 0.05;
export const QTY_MAX_STEPS = 4;

export function qtyDiscountRate(qty: number): number {
  const extras = Math.max(0, qty - 1);
  return Math.min(extras, QTY_MAX_STEPS) * QTY_STEP;
}

export function nextQtyTier(qty: number): { qty: number; rate: number } | null {
  const currentRate = qtyDiscountRate(qty);
  if (currentRate >= QTY_STEP * QTY_MAX_STEPS) return null;
  const nextQ = qty + 1;
  return { qty: nextQ, rate: qtyDiscountRate(nextQ) };
}
