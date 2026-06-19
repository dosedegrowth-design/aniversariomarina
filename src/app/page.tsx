import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProductCard from "@/components/product-card";
import JerseyArt from "@/components/jersey-art";
import { PRODUCTS, priceFmt, pixPrice } from "@/lib/products";

export default function Home() {
  const hero = PRODUCTS[0];
  const rest = PRODUCTS.slice(1);

  return (
    <main className="min-h-screen">
      <Header />

      {/* HERO */}
      <section className="tone-1 relative overflow-hidden border-b border-green-line">
        <div className="mx-auto max-w-md px-5 pt-6 pb-8">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
            <span className="inline-block h-2 w-2 animate-pulse-soft rounded-full bg-[#FF2D2D] shadow-[0_0_10px_#FF2D2D]" />
            Copa 2026 ·{" "}
            <span className="rounded-md bg-[#FF2D2D] px-1.5 py-0.5 font-bold tracking-widest text-white animate-pulse-soft shadow-[0_0_12px_rgba(255,45,45,0.6)]">
              Estoque limitado
            </span>
          </div>
          <h1 className="mt-3 font-display text-5xl leading-[0.95] tracking-wide text-cream">
            A camisa que
            <br />
            <span className="text-gold">carrega a história.</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-cream/75">
            Camisas oficiais e retrô da Seleção, com curadoria e autenticidade.
            Veste a camisa. Sente a copa.
          </p>

          <div
            className="relative mt-6 overflow-hidden rounded-3xl border border-green-line"
            style={{
              background: `radial-gradient(circle at 50% 20%, ${hero.primary}33, transparent 60%), linear-gradient(180deg, #14352A, #0B1F17)`,
            }}
          >
            <div className="absolute left-3 top-3 z-10">
              <span className="chip bg-gold/90 text-green-deep">
                {hero.badge}
              </span>
            </div>
            <JerseyArt
              primary={hero.primary}
              secondary={hero.secondary}
              accent={hero.accent}
              number="26"
              className="h-72 w-full p-6"
            />
            <div className="border-t border-green-line bg-green-deep/70 px-5 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
                {hero.edition}
              </p>
              <div className="mt-1 flex items-end justify-between gap-3">
                <h2 className="font-display text-2xl tracking-wide text-cream">
                  {hero.name}
                </h2>
                <div className="text-right">
                  {hero.originalPrice && (
                    <div className="flex items-center justify-end gap-1.5">
                      <p className="text-[11px] text-cream/50 line-through">
                        {priceFmt(hero.originalPrice)}
                      </p>
                      <span className="rounded-md bg-red-accent px-1 py-0.5 text-[9px] font-bold uppercase tracking-wide text-cream">
                        -{Math.round((1 - hero.price / hero.originalPrice) * 100)}%
                      </span>
                    </div>
                  )}
                  <p className="font-display text-2xl leading-none text-cream text-shadow-gold">
                    {priceFmt(hero.price)}
                  </p>
                </div>
              </div>
              <Link
                href={`/produto/${hero.slug}`}
                className="mt-4 flex w-full items-center justify-center rounded-xl bg-gold py-3.5 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
              >
                Comprar agora
              </Link>
              <p className="mt-2 text-center text-[11px] text-gold-soft">
                {priceFmt(pixPrice(hero.price))} no PIX · 12x sem juros
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="tone-2 border-b border-green-line">
        <div className="mx-auto grid max-w-md grid-cols-3 divide-x divide-green-line">
          {[
            { t: "Frete grátis", s: "Brasil todo" },
            { t: "Autêntica", s: "ou seu $ de volta" },
            { t: "Entrega", s: "7 a 10 dias" },
          ].map((item) => (
            <div key={item.t} className="px-3 py-4 text-center">
              <p className="font-display text-base tracking-wide text-gold">
                {item.t}
              </p>
              <p className="mt-1 text-[11px] text-cream/70">{item.s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATALOG */}
      <section id="catalogo" className="tone-3 border-b border-green-line">
        <div className="mx-auto max-w-md px-5 py-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
                Coleção
              </p>
              <h2 className="font-display text-3xl tracking-wide text-cream">
                Camisas em destaque
              </h2>
            </div>
            <span className="text-[11px] uppercase tracking-widest text-cream/60">
              {PRODUCTS.length} peças
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {rest.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="tone-4 border-b border-green-line">
        <div className="mx-auto max-w-md px-5 py-8">
          <div className="overflow-hidden rounded-3xl border border-green-line bg-grass">
            <div className="p-6">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
                Por que Veste Copa
              </p>
              <h3 className="mt-2 font-display text-3xl leading-tight tracking-wide text-cream">
                Toda camisa
                <br />
                tem uma história.
                <br />
                <span className="text-gold">Aqui ela continua.</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">
                Não vendemos camiseta — entregamos memória. Cada peça passa por
                dupla checagem de autenticidade, vem com tag numerada e a história
                do uniforme original. Quem veste, sabe.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-green-line bg-green-deep/70 p-3">
                  <p className="font-display text-3xl text-gold text-shadow-gold">
                    +12k
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-cream/60">
                    torcedores
                  </p>
                </div>
                <div className="rounded-xl border border-green-line bg-green-deep/70 p-3">
                  <p className="font-display text-3xl text-gold text-shadow-gold">
                    4.9
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-cream/60">
                    ★ avaliação
                  </p>
                </div>
                <div className="rounded-xl border border-green-line bg-green-deep/70 p-3">
                  <p className="font-display text-3xl text-gold text-shadow-gold">
                    72h
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-cream/60">
                    pra postar
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="tone-5 border-b border-green-line">
        <div className="mx-auto max-w-md px-5 py-8">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
            Quem veste, fala
          </p>
          <h3 className="mt-1 font-display text-3xl tracking-wide text-cream">
            Mais de 12 mil compras
          </h3>

          <div className="mt-5 flex snap-rail gap-3 overflow-x-auto -mx-5 px-5 pb-1">
            {[
              {
                n: "Lucas R.",
                c: "Brasil 2002 Penta",
                t: "Chegou em 3 dias, qualidade absurda. Parece a camisa de coleção do meu pai. Vou comprar a 94 também.",
              },
              {
                n: "Bia M.",
                c: "Brasil I 2026/27",
                t: "Tecido leve, caimento perfeito. O bordado do brasão é detalhista. Recomendo demais.",
              },
              {
                n: "Felipe A.",
                c: "Edição Cristo",
                t: "Diferente de tudo que tem no mercado. Comprei numerada e veio com certificado. Vale cada centavo.",
              },
            ].map((r) => (
              <div
                key={r.n}
                className="w-[78%] shrink-0 rounded-2xl border border-green-line bg-green-mid/60 p-4"
              >
                <div className="flex items-center gap-2 text-gold">
                  {"★★★★★".split("").map((s, i) => (
                    <span key={i} className="text-sm">
                      {s}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-cream/90">
                  &ldquo;{r.t}&rdquo;
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-green-line/60 pt-3 text-[11px]">
                  <span className="font-semibold text-cream">{r.n}</span>
                  <span className="text-cream/60">{r.c}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="tone-6">
        <div className="mx-auto max-w-md px-5 py-12">
          <div className="rounded-3xl border border-gold/40 bg-gradient-to-br from-green-mid to-green-deep p-6 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
              Última chamada
            </p>
            <h3 className="mt-2 font-display text-3xl leading-tight tracking-wide text-cream">
              A próxima copa
              <br />
              <span className="text-gold">é com a sua camisa.</span>
            </h3>
            <Link
              href={`/produto/${hero.slug}`}
              className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-gold py-3.5 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
            >
              Garantir a minha
            </Link>
            <p className="mt-2 text-[11px] text-cream/60">
              Estoque limitado · frete grátis ainda hoje
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
