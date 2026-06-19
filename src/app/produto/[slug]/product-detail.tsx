"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import JerseyArt from "@/components/jersey-art";
import { useCart } from "@/lib/cart";
import { priceFmt, pixPrice, type Product, type Size } from "@/lib/products";

export default function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const { add } = useCart();
  const [size, setSize] = useState<Size | null>(null);
  const [cep, setCep] = useState("");
  const [freeShippingCelebration, setFreeShippingCelebration] = useState(false);
  const [shippingShown, setShippingShown] = useState(false);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const handleAdd = (buyNow: boolean) => {
    if (!size) {
      toast.error("Escolha um tamanho");
      return;
    }
    add({
      slug: product.slug,
      name: product.name,
      edition: product.edition,
      size,
      price: product.price,
      primary: product.primary,
      secondary: product.secondary,
    });
    if (buyNow) {
      router.push("/carrinho");
    } else {
      toast.success("Adicionada ao carrinho", {
        description: `${product.name} · ${size}`,
      });
    }
  };

  const triggerFreeShipping = () => {
    setShippingShown(true);
    setFreeShippingCelebration(true);
    setTimeout(() => setFreeShippingCelebration(false), 2600);
  };

  return (
    <article>
      {/* Gallery */}
      <div
        className="relative aspect-square w-full overflow-hidden"
        style={{
          background: `radial-gradient(circle at 50% 30%, ${product.primary}33, transparent 60%), linear-gradient(180deg, #14352A, #0B1F17)`,
        }}
      >
        {product.badge && (
          <span className="chip absolute left-3 top-3 z-10 bg-gold/90 text-green-deep">
            {product.badge}
          </span>
        )}
        <JerseyArt
          primary={product.primary}
          secondary={product.secondary}
          accent={product.accent}
          number={product.year.slice(-2)}
          className="h-full w-full p-8"
        />
      </div>

      <div className="mx-auto max-w-md px-5 py-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
          {product.edition} · {product.year}
        </p>
        <h1 className="mt-1 font-display text-4xl leading-tight tracking-wide text-cream">
          {product.name}
        </h1>

        <div className="mt-3 flex items-center gap-2 text-sm text-cream/80">
          <span className="text-gold">★★★★★</span>
          <span>4.9</span>
          <span className="text-cream/40">·</span>
          <span className="text-cream/60">312 avaliações</span>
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
        <p className="mt-1 text-sm text-gold-soft">
          ou {priceFmt(pixPrice(product.price))} no PIX (-10%)
        </p>
        <p className="text-xs text-cream/60">
          em até 12x de {priceFmt(product.price / 12)} sem juros
        </p>

        {/* Size selector */}
        <div className="mt-7">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
              Tamanho
            </p>
            <button className="text-[11px] uppercase tracking-widest text-cream/70 underline">
              Tabela de medidas
            </button>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`rounded-xl border py-3 text-sm font-bold transition ${
                  size === s
                    ? "border-gold bg-gold text-green-deep"
                    : "border-green-line bg-green-mid/60 text-cream active:bg-green-mid"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Buy buttons */}
        <div className="mt-6 space-y-2">
          <button
            onClick={() => handleAdd(true)}
            className="w-full rounded-xl bg-gold py-4 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
          >
            Comprar agora
          </button>
          <button
            onClick={() => handleAdd(false)}
            className="w-full rounded-xl border border-gold/60 bg-transparent py-3.5 font-bold uppercase tracking-wider text-gold active:bg-green-mid"
          >
            Adicionar ao carrinho
          </button>
        </div>

        {/* Shipping calc */}
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-green-line bg-green-mid/40 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
            Calcular frete e prazo
          </p>
          <div className="mt-2 flex gap-2">
            <input
              inputMode="numeric"
              maxLength={9}
              value={cep}
              onChange={(e) => setCep(e.target.value)}
              onFocus={triggerFreeShipping}
              placeholder="00000-000"
              className="w-full rounded-lg border border-green-line bg-green-deep px-3 py-2.5 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
            />
            <button
              onClick={triggerFreeShipping}
              className="rounded-lg bg-cream px-4 text-sm font-bold text-green-deep active:scale-95"
            >
              OK
            </button>
          </div>
          {shippingShown && (
            <div className="mt-3 flex items-center justify-between rounded-lg border border-gold/50 bg-green-deep px-3 py-2.5 text-sm">
              <div>
                <p className="font-semibold text-cream">
                  🎉 Frete grátis garantido
                </p>
                <p className="text-xs text-cream/65">
                  Entrega em 7 a 10 dias úteis
                </p>
              </div>
              <p className="font-display text-lg text-gold">Grátis</p>
            </div>
          )}

          {freeShippingCelebration && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-green-deep/95 px-4 text-center animate-pop-in">
              <div>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold text-2xl">
                  ✓
                </div>
                <p className="mt-3 font-display text-3xl leading-tight tracking-wide text-cream">
                  Você ganhou
                  <br />
                  <span className="text-gold">FRETE GRÁTIS</span>
                </p>
                <p className="mt-1 text-xs text-cream/70">
                  Entrega em 7 a 10 dias úteis
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Story */}
        <section className="mt-8">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
            A história
          </p>
          <p className="mt-2 text-sm leading-relaxed text-cream/85">
            {product.story}
          </p>
        </section>

        {/* Highlights */}
        <section className="mt-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
            Detalhes
          </p>
          <ul className="mt-2 space-y-2">
            {product.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2 text-sm text-cream/85"
              >
                <span className="mt-0.5 text-gold">✓</span>
                {h}
              </li>
            ))}
          </ul>
        </section>

        {/* Guarantees */}
        <section className="mt-8 grid grid-cols-2 gap-2 text-center">
          {[
            { t: "Autêntica", s: "Tag numerada" },
            { t: "Frete grátis", s: "Brasil todo" },
            { t: "Troca fácil", s: "7 dias" },
            { t: "Pagamento", s: "PIX, cartão, boleto" },
          ].map((g) => (
            <div
              key={g.t}
              className="rounded-xl border border-green-line bg-green-mid/40 p-3"
            >
              <p className="font-display text-base text-gold">{g.t}</p>
              <p className="text-[11px] text-cream/65">{g.s}</p>
            </div>
          ))}
        </section>
      </div>

      {/* Sticky bottom buy bar */}
      <div className="sticky bottom-0 z-30 border-t border-green-line bg-green-deep/95 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center gap-3 px-5 py-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] text-cream/60">{product.name}</p>
            <p className="font-display text-xl leading-none text-gold">
              {priceFmt(product.price)}
            </p>
          </div>
          <button
            onClick={() => handleAdd(true)}
            className="ml-auto flex-1 rounded-xl bg-gold py-3 text-sm font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
          >
            Comprar
          </button>
        </div>
      </div>
    </article>
  );
}
