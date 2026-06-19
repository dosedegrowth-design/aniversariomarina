import Link from "next/link";
import AlbumHeader from "@/components/album-header";
import AlbumFooter from "@/components/album-footer";
import AlbumProductCard from "@/components/album-product-card";
import { PRODUCTS, priceFmt, pixPrice, COUPON } from "@/lib/album-products";

export default function AlbumHome() {
  const featured = PRODUCTS[0];
  const rest = PRODUCTS.slice(1);

  return (
    <main className="min-h-screen">
      <AlbumHeader />

      {/* HERO */}
      <section className="tone-1 relative overflow-hidden border-b border-green-line">
        <div className="mx-auto max-w-md px-5 pt-6 pb-8">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
            <span className="inline-block h-2 w-2 animate-pulse-soft rounded-full bg-[#FF2D2D] shadow-[0_0_10px_#FF2D2D]" />
            Copa 2026 ·{" "}
            <span className="rounded-md bg-[#FF2D2D] px-1.5 py-0.5 font-bold tracking-widest text-white animate-pulse-soft shadow-[0_0_12px_rgba(255,45,45,0.6)]">
              Estoque limitado
            </span>
          </div>
          <h1 className="mt-3 font-display text-5xl leading-[0.95] tracking-wide text-cream">
            A sua Copa
            <br />
            <span className="text-br-yellow">começa aqui.</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-cream/75">
            Álbum oficial, figurinhas Panini e tudo pra família torcer junto.
            Veste a torcida, cola a Copa.
          </p>

          {/* Featured */}
          <div
            className={`relative mt-6 overflow-hidden rounded-3xl border border-green-line bg-gradient-to-br ${featured.bg}`}
          >
            <div className="absolute left-3 top-3 z-10">
              <span className="chip bg-br-yellow/90 text-green-deep">
                ★ {featured.badge}
              </span>
            </div>
            <div className="flex h-72 items-center justify-center text-[140px] drop-shadow-xl">
              {featured.emoji}
            </div>
            <div className="border-t border-green-line bg-green-deep/80 px-5 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
                {featured.tag}
              </p>
              <div className="mt-1 flex items-end justify-between gap-3">
                <h2 className="font-display text-2xl tracking-wide text-cream">
                  {featured.name}
                </h2>
                <div className="text-right">
                  {featured.originalPrice && (
                    <div className="flex items-center justify-end gap-1.5">
                      <p className="text-[11px] text-cream/50 line-through">
                        {priceFmt(featured.originalPrice)}
                      </p>
                      <span className="rounded-md bg-red-accent px-1 py-0.5 text-[9px] font-bold uppercase tracking-wide text-cream">
                        -
                        {Math.round(
                          (1 - featured.price / (featured.originalPrice ?? 1)) *
                            100,
                        )}
                        %
                      </span>
                    </div>
                  )}
                  <p className="font-display text-2xl leading-none text-cream text-shadow-gold">
                    {priceFmt(featured.price)}
                  </p>
                </div>
              </div>
              <Link
                href={`/album/produto/${featured.slug}`}
                className="mt-4 flex w-full items-center justify-center rounded-xl bg-br-yellow py-3.5 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
              >
                Quero o meu →
              </Link>
              <p className="mt-2 text-center text-[11px] text-br-yellow">
                {priceFmt(pixPrice(featured.price))} no PIX · 12x sem juros
              </p>
            </div>
          </div>

          {/* Coupon */}
          <div className="mt-5 flex items-center gap-3 rounded-2xl border-2 border-dashed border-br-yellow/40 bg-green-mid/40 p-3">
            <div className="text-3xl">🎁</div>
            <div className="flex-1">
              <p className="text-[11px] font-bold uppercase tracking-widest text-br-yellow">
                Ganhe R$10 OFF
              </p>
              <p className="text-xs text-cream/75">
                acima de {priceFmt(COUPON.min)} · cupom{" "}
                <strong className="rounded bg-br-yellow px-1.5 py-0.5 font-bold text-green-deep">
                  {COUPON.code}
                </strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="tone-2 border-b border-green-line">
        <div className="mx-auto grid max-w-md grid-cols-3 divide-x divide-green-line">
          {[
            { t: "Frete grátis", s: "acima R$199" },
            { t: "PIX -10%", s: "ou 12x sem juros" },
            { t: "Entrega", s: "5 a 10 dias" },
          ].map((item) => (
            <div key={item.t} className="px-3 py-4 text-center">
              <p className="font-display text-base tracking-wide text-br-yellow">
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
              <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
                Coleção Copa 2026
              </p>
              <h2 className="font-display text-3xl tracking-wide text-cream">
                Pra você, pra família,
                <br />
                <span className="text-br-yellow">pra casa.</span>
              </h2>
            </div>
            <span className="text-[11px] uppercase tracking-widest text-cream/60">
              {PRODUCTS.length} itens
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {rest.map((p) => (
              <AlbumProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="tone-4 border-b border-green-line">
        <div className="mx-auto max-w-md px-5 py-10">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
            Como funciona
          </p>
          <h3 className="mt-1 font-display text-3xl tracking-wide text-cream">
            Compra fácil em
            <br />
            <span className="text-br-yellow">3 passos.</span>
          </h3>

          <ol className="mt-5 space-y-3">
            {[
              {
                n: "1",
                t: "Escolhe e adiciona",
                s: "Monta seu kit (álbum + figurinhas + acessórios).",
              },
              {
                n: "2",
                t: "Paga seguro",
                s: "PIX (-10%), cartão em 12x ou boleto. Mercado Pago.",
              },
              {
                n: "3",
                t: "Recebe em casa",
                s: "5 a 10 dias úteis pra todo o Brasil.",
              },
            ].map((step) => (
              <li
                key={step.n}
                className="flex gap-4 rounded-2xl border border-green-line bg-green-mid/50 p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-br-yellow font-display text-xl font-extrabold text-green-deep">
                  {step.n}
                </span>
                <div>
                  <p className="font-display text-lg tracking-wide text-cream">
                    {step.t}
                  </p>
                  <p className="text-sm text-cream/75">{step.s}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="tone-5 border-b border-green-line">
        <div className="mx-auto max-w-md px-5 py-8">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
            Quem comprou
          </p>
          <h3 className="mt-1 font-display text-3xl tracking-wide text-cream">
            +8 mil famílias colando
          </h3>

          <div className="mt-5 grid gap-3">
            {[
              {
                n: "Carla M.",
                p: "Álbum Capa Dura",
                t: "Chegou em 5 dias, meu filho amou. Capa linda, miolo premium. Já comprei envelopes pra trocar com a escola.",
              },
              {
                n: "Marcos R.",
                p: "Brochura + 20 envelopes",
                t: "Custo-benefício imbatível. Figurinhas oficiais Panini, embalagem caprichada. Recomendo demais.",
              },
              {
                n: "Ana P.",
                p: "Bandeira Brasil",
                t: "Bandeira gigante, cores vivas, qualidade incrível. Já tá na sala esperando a Copa começar.",
              },
            ].map((r) => (
              <div
                key={r.n}
                className="rounded-2xl border border-green-line bg-green-mid/50 p-4"
              >
                <div className="flex items-center gap-1 text-br-yellow">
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
                  <span className="text-cream/60">{r.p}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="tone-6">
        <div className="mx-auto max-w-md px-5 py-12">
          <div className="rounded-3xl border border-br-yellow/40 bg-gradient-to-br from-green-mid to-green-deep p-6 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
              Última chamada
            </p>
            <h3 className="mt-2 font-display text-3xl leading-tight tracking-wide text-cream">
              Vai colar a Copa
              <br />
              <span className="text-br-yellow">de qual jeito?</span>
            </h3>
            <p className="mt-2 text-sm text-cream/75">
              Cupom <strong>{COUPON.code}</strong> · R$ 10 OFF acima de{" "}
              {priceFmt(COUPON.min)}
            </p>
            <Link
              href={`/album/produto/${featured.slug}`}
              className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-br-yellow py-4 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
            >
              Garantir meu álbum
            </Link>
          </div>
        </div>
      </section>

      <AlbumFooter />
    </main>
  );
}
