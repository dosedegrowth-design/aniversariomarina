"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAlbumCart } from "@/lib/album-cart";
import { priceFmt, pixPrice, type Product } from "@/lib/album-products";

export default function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const { add } = useAlbumCart();
  const [qty, setQty] = useState(1);
  const [cep, setCep] = useState("");
  const [shipping, setShipping] = useState(false);
  const [celebration, setCelebration] = useState(false);

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const handleAdd = (buyNow: boolean) => {
    add(
      {
        slug: product.slug,
        name: product.name,
        tag: product.tag,
        price: product.price,
        emoji: product.emoji,
        bg: product.bg,
      },
      qty,
    );
    if (buyNow) {
      router.push("/album/carrinho");
    } else {
      toast.success("Adicionado ao carrinho", {
        description: `${product.name} · ${qty}x`,
      });
    }
  };

  const triggerFree = () => {
    setShipping(true);
    setCelebration(true);
    setTimeout(() => setCelebration(false), 2600);
  };

  return (
    <article>
      {/* Image */}
      <div
        className={`relative aspect-square w-full overflow-hidden bg-gradient-to-br ${product.bg}`}
      >
        {product.badge && (
          <span className="chip absolute left-3 top-3 z-10 bg-br-yellow/90 text-green-deep">
            {product.badge}
          </span>
        )}
        <div className="absolute inset-0 flex items-center justify-center text-[180px] drop-shadow-2xl">
          {product.emoji}
        </div>
      </div>

      <div className="mx-auto max-w-md px-5 py-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
          {product.tag}
        </p>
        <h1 className="mt-1 font-display text-4xl leading-tight tracking-wide text-cream">
          {product.name}
        </h1>

        <div className="mt-3 flex items-center gap-2 text-sm text-cream/80">
          <span className="text-br-yellow">★★★★★</span>
          <span>4.9</span>
          <span className="text-cream/40">·</span>
          <span className="text-cream/60">428 avaliações</span>
        </div>

        <div className="mt-5 flex items-end gap-3">
          <p className="font-display text-5xl leading-none text-cream text-shadow-gold">
            {priceFmt(product.price)}
          </p>
          {discount > 0 && (
            <span className="mb-1 rounded-md bg-red-accent px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-cream">
              -{discount}%
            </span>
          )}
        </div>
        {product.originalPrice && (
          <p className="text-sm text-cream/50 line-through">
            de {priceFmt(product.originalPrice)}
          </p>
        )}
        <p className="mt-1 text-sm text-br-yellow">
          ou {priceFmt(pixPrice(product.price))} no PIX (-10%)
        </p>
        <p className="text-xs text-cream/60">
          em até 12x de {priceFmt(product.price / 12)} sem juros
        </p>

        {/* Quantity */}
        <div className="mt-7">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
            Quantidade
          </p>
          <div className="mt-3 inline-flex items-center rounded-xl border border-green-line bg-green-mid/50">
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="px-4 py-3 text-cream/80 active:bg-green-mid"
            >
              −
            </button>
            <span className="w-10 text-center font-bold text-cream">{qty}</span>
            <button
              onClick={() => setQty(qty + 1)}
              className="px-4 py-3 text-cream/80 active:bg-green-mid"
            >
              +
            </button>
          </div>
        </div>

        {/* Buy buttons */}
        <div className="mt-6 space-y-2">
          <button
            onClick={() => handleAdd(true)}
            className="w-full rounded-xl bg-br-yellow py-4 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
          >
            Comprar agora
          </button>
          <button
            onClick={() => handleAdd(false)}
            className="w-full rounded-xl border border-br-yellow/60 bg-transparent py-3.5 font-bold uppercase tracking-wider text-br-yellow active:bg-green-mid"
          >
            Adicionar ao carrinho
          </button>
        </div>

        {/* Shipping */}
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-green-line bg-green-mid/40 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
            Calcular frete e prazo
          </p>
          <div className="mt-2 flex gap-2">
            <input
              inputMode="numeric"
              maxLength={9}
              value={cep}
              onChange={(e) => setCep(e.target.value)}
              onFocus={triggerFree}
              placeholder="00000-000"
              className="w-full rounded-lg border border-green-line bg-green-deep px-3 py-2.5 text-sm text-cream placeholder:text-cream/40 focus:border-br-yellow focus:outline-none"
            />
            <button
              onClick={triggerFree}
              className="rounded-lg bg-cream px-4 text-sm font-bold text-green-deep active:scale-95"
            >
              OK
            </button>
          </div>
          {shipping && (
            <div className="mt-3 flex items-center justify-between rounded-lg border border-br-yellow/50 bg-green-deep px-3 py-2.5 text-sm">
              <div>
                <p className="font-semibold text-cream">
                  Frete a partir de R$ 12,90
                </p>
                <p className="text-xs text-cream/65">
                  Grátis acima de R$ 199 · 5 a 10 dias úteis
                </p>
              </div>
              <p className="font-display text-lg text-br-yellow">OK</p>
            </div>
          )}
          {celebration && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-green-deep/95 px-4 text-center animate-pop-in">
              <div>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-br-yellow text-2xl">
                  📦
                </div>
                <p className="mt-3 font-display text-2xl leading-tight tracking-wide text-cream">
                  Entregamos pra
                  <br />
                  <span className="text-br-yellow">todo o Brasil</span>
                </p>
                <p className="mt-1 text-xs text-cream/70">
                  Em 5 a 10 dias úteis · grátis acima de R$199
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Story */}
        <section className="mt-8">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
            A história
          </p>
          <p className="mt-2 text-sm leading-relaxed text-cream/85">
            {product.story}
          </p>
        </section>

        {/* Highlights */}
        <section className="mt-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
            Detalhes
          </p>
          <ul className="mt-2 space-y-2">
            {product.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2 text-sm text-cream/85"
              >
                <span className="mt-0.5 text-br-yellow">✓</span>
                {h}
              </li>
            ))}
          </ul>
        </section>

        {/* Guarantees */}
        <section className="mt-8 grid grid-cols-2 gap-2 text-center">
          {[
            { t: "Original", s: "Oficial Panini" },
            { t: "Frete", s: "Grátis +R$199" },
            { t: "Troca", s: "7 dias" },
            { t: "Pagamento", s: "PIX/Cartão/Boleto" },
          ].map((g) => (
            <div
              key={g.t}
              className="rounded-xl border border-green-line bg-green-mid/40 p-3"
            >
              <p className="font-display text-base text-br-yellow">{g.t}</p>
              <p className="text-[11px] text-cream/65">{g.s}</p>
            </div>
          ))}
        </section>
      </div>

      {/* Sticky bar */}
      <div className="sticky bottom-0 z-30 border-t border-green-line bg-green-deep/95 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center gap-3 px-5 py-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] text-cream/60">{product.name}</p>
            <p className="font-display text-xl leading-none text-br-yellow">
              {priceFmt(product.price * qty)}
            </p>
          </div>
          <button
            onClick={() => handleAdd(true)}
            className="ml-auto flex-1 rounded-xl bg-br-yellow py-3 text-sm font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
          >
            Comprar
          </button>
        </div>
      </div>
    </article>
  );
}
