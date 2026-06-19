export type Product = {
  slug: string;
  name: string;
  tag: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  hot?: boolean;
  emoji: string;
  bg: string;
  accent: string;
  description: string;
  story: string;
  highlights: string[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "album-capa-dura",
    name: "Álbum Capa Dura Copa 2026",
    tag: "Edição Premium · Panini",
    price: 74.9,
    originalPrice: 99.9,
    badge: "Mais cobiçado",
    hot: true,
    emoji: "📕",
    bg: "from-[#002776] to-[#1E4DAB]",
    accent: "#FFD500",
    description:
      "A peça pra colecionador. Capa dura, miolo em papel premium e espaço pra todas as figurinhas dessa Copa.",
    story:
      "É o álbum que vai virar herança. Os pais guardam, os filhos abrem em 2030 e revivem cada gol, cada figurinha trocada no recreio. Capa dura, miolo couché, durabilidade pra atravessar Copas.",
    highlights: [
      "Capa dura premium, durável",
      "Miolo em papel couché",
      "Espaço pra 670+ figurinhas",
      "Edição oficial Panini",
    ],
  },
  {
    slug: "album-brochura",
    name: "Álbum Brochura Copa 2026",
    tag: "Capa mole · Panini",
    price: 24.9,
    originalPrice: 34.9,
    badge: "Mais vendido",
    hot: true,
    emoji: "📗",
    bg: "from-[#009C3B] to-[#00702A]",
    accent: "#FFD500",
    description:
      "O clássico de toda Copa. Leve, prático e o melhor custo-benefício pra entrar no jogo.",
    story:
      "A primeira Copa do seu filho começa aqui. Esse é o álbum que todo mundo conhece, leve no caminho da escola, troca figurinha no intervalo, cola junto antes do jogo. Memória de uma Copa inteira.",
    highlights: [
      "Capa mole flexível",
      "Mesmo conteúdo do capa dura",
      "Edição oficial Panini",
      "Pronto pra colar",
    ],
  },
  {
    slug: "envelope-figurinhas",
    name: "Envelope com 7 Figurinhas",
    tag: "Pacote oficial Panini",
    price: 7.0,
    emoji: "🎴",
    bg: "from-[#FFD500] to-[#FFB800]",
    accent: "#002776",
    description: "7 figurinhas oficiais. Compre vários, troque com a galera.",
    story:
      "É o ritual que move o mundo nesses meses. Você compra, abre tremendo, separa os repetidos, e parte pra próxima. Cada envelope é uma chance.",
    highlights: [
      "7 figurinhas oficiais Panini",
      "Brilhantes podem aparecer",
      "Ideal pra troca",
      "Quanto mais, mais chances",
    ],
  },
  {
    slug: "bandeira-brasil",
    name: "Bandeira Brasil 87×145cm",
    tag: "Estampada · BrasilFlex",
    price: 15.99,
    emoji: "🇧🇷",
    bg: "from-[#FFD500] via-[#009C3B] to-[#002776]",
    accent: "#FFFFFF",
    description: "Bandeira tamanho oficial pra estender no jogo.",
    story:
      "Cores vivas, tecido resistente, costura reforçada. Pra pendurar na janela, levar pro estádio ou estender na sala no dia do jogo.",
    highlights: [
      "Tamanho oficial 87×145cm",
      "Tecido resistente",
      "Cores vivas",
      "Costura reforçada",
    ],
  },
  {
    slug: "varal-bandeirinhas",
    name: "Varal Bandeirinhas 5m",
    tag: "Decoração Brasil",
    price: 9.99,
    emoji: "🎉",
    bg: "from-[#009C3B] to-[#FFD500]",
    accent: "#002776",
    description: "5 metros de bandeirinhas pra deixar a casa em clima de Copa.",
    story:
      "Pendura na sala, na varanda, no quintal. Em 2 minutos a casa já tá no clima. Aquele toque que fala 'aqui é Brasil'.",
    highlights: [
      "5 metros de comprimento",
      "Várias bandeirinhas",
      "Fácil de pendurar",
      "Reutilizável",
    ],
  },
  {
    slug: "tiara-brasil",
    name: "Tiara Laço Verde/Amarela",
    tag: "Acessório festa",
    price: 9.99,
    emoji: "🎀",
    bg: "from-[#FFD500] to-[#FF3D7F]",
    accent: "#002776",
    description: "Tiara em laço verde e amarelo pras crianças (e adultos).",
    story:
      "Pra criança entrar no clima, pra foto da família reunida na frente da TV, pra subir story de torcida.",
    highlights: [
      "Laço verde e amarelo",
      "Confortável de usar",
      "Tamanho universal",
      "Perfeita pra fotos",
    ],
  },
];

export function findAlbumProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function priceFmt(v: number): string {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function pixPrice(value: number): number {
  return value * 0.9;
}

export const COUPON = { code: "BEMVINDO", off: 10, min: 199 };
