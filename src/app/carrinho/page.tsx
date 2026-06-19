"use client";

import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { useCart } from "@/lib/cart";
import {
  priceFmt,
  pixPrice,
  qtyDiscountRate,
  nextQtyTier,
  QTY_STEP,
  QTY_MAX_STEPS,
} from "@/lib/products";

export default function CartPage() {
  const { items, subtotal, count, setQuantity, remove } = useCart();
  const qtyRate = qtyDiscountRate(count);
  const qtyDiscount = subtotal * qtyRate;
  const afterQty = subtotal - qtyDiscount;
  const next = nextQtyTier(count);
  const maxRate = QTY_STEP * QTY_MAX_STEPS;
  const progress = Math.min(qtyRate / maxRate, 1);

  return (
    <main className="min-h-screen">
      <Header />

      <div className="mx-auto max-w-md px-5 py-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
          Carrinho
        </p>
        <h1 className="mt-1 font-display text-4xl tracking-wide text-cream">
          Sua sacola
        </h1>

        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <>
            {/* Quantity discount ladder */}
            <div className="mt-5 rounded-2xl border border-gold/40 bg-gradient-to-br from-green-mid to-green-deep p-4">
              <div className="flex items-baseline justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
                  Desconto progressivo
                </p>
                <p className="font-display text-2xl text-gold">
                  -{Math.round(qtyRate * 100)}%
                </p>
              </div>
              {next ? (
                <p className="mt-1 text-xs text-cream/80">
                  Adicione mais <strong className="text-gold">1 camisa</strong>{" "}
                  e ganhe{" "}
                  <strong className="text-gold">
                    -{Math.round(next.rate * 100)}%
                  </strong>
                  .
                </p>
              ) : (
                <p className="mt-1 text-xs text-gold-soft">
                  🎉 Você bateu o desconto máximo!
                </p>
              )}
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-green-line/70">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold-soft to-gold transition-all"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
              <div className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-cream/55">
                <span>1 = 0%</span>
                <span>2 = 5%</span>
                <span>3 = 10%</span>
                <span>4 = 15%</span>
                <span>5+ = 20%</span>
              </div>
            </div>

            <ul className="mt-4 space-y-3">
              {items.map((item) => (
                <li
                  key={`${item.slug}-${item.size}`}
                  className="flex gap-3 rounded-2xl border border-green-line bg-green-mid/50 p-3"
                >
                  <div
                    className="h-24 w-20 shrink-0 rounded-xl border border-green-line"
                    style={{
                      background: `linear-gradient(180deg, ${item.primary}, ${item.secondary})`,
                    }}
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gold-soft">
                      {item.edition}
                    </p>
                    <p className="truncate font-display text-lg tracking-wide text-cream">
                      {item.name}
                    </p>
                    <p className="text-xs text-cream/60">Tamanho {item.size}</p>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-green-line bg-green-deep">
                        <button
                          aria-label="Diminuir"
                          onClick={() =>
                            setQuantity(item.slug, item.size, item.quantity - 1)
                          }
                          className="px-3 py-1 text-cream/80 active:bg-green-mid"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-sm font-bold text-cream">
                          {item.quantity}
                        </span>
                        <button
                          aria-label="Aumentar"
                          onClick={() =>
                            setQuantity(item.slug, item.size, item.quantity + 1)
                          }
                          className="px-3 py-1 text-cream/80 active:bg-green-mid"
                        >
                          +
                        </button>
                      </div>
                      <p className="font-display text-lg text-cream">
                        {priceFmt(item.price * item.quantity)}
                      </p>
                    </div>
                    <button
                      onClick={() => remove(item.slug, item.size)}
                      className="mt-2 text-[11px] uppercase tracking-widest text-cream/55 underline active:text-red-accent"
                    >
                      remover
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl border border-green-line bg-green-mid/40 p-4 text-sm">
              <Row label="Subtotal" value={priceFmt(subtotal)} />
              {qtyDiscount > 0 && (
                <Row
                  label={`Desconto ${Math.round(qtyRate * 100)}% (${count} camisas)`}
                  value={`-${priceFmt(qtyDiscount)}`}
                  accent
                />
              )}
              <Row label="Frete" value="Grátis" accent />
              <div className="my-3 border-t border-green-line/70" />
              <div className="flex items-end justify-between">
                <span className="text-cream/70">Total</span>
                <span className="font-display text-3xl text-cream text-shadow-gold">
                  {priceFmt(afterQty)}
                </span>
              </div>
              <p className="mt-1 text-right text-xs text-gold-soft">
                ou {priceFmt(pixPrice(afterQty))} no PIX
              </p>
            </div>

            <Link
              href="/checkout"
              className="mt-5 flex w-full items-center justify-center rounded-xl bg-gold py-4 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
            >
              Finalizar compra
            </Link>
            <Link
              href="/"
              className="mt-2 block text-center text-xs uppercase tracking-widest text-cream/60 underline"
            >
              continuar comprando
            </Link>
          </>
        )}
      </div>

      <Footer />
    </main>
  );
}

function Row({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-1">
      <span className="text-cream/70">{label}</span>
      <span className={accent ? "font-bold text-gold" : "text-cream"}>
        {value}
      </span>
    </div>
  );
}

function EmptyCart() {
  return (
    <div className="mt-10 rounded-3xl border border-green-line bg-green-mid/40 p-8 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-deep border border-green-line">
        <span className="text-2xl">🛒</span>
      </div>
      <h2 className="mt-4 font-display text-2xl tracking-wide text-cream">
        Sua sacola tá vazia
      </h2>
      <p className="mt-2 text-sm text-cream/70">
        Bora escolher a camisa que vai pra Copa com você.
      </p>
      <Link
        href="/"
        className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-gold py-3.5 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
      >
        Ver camisas
      </Link>
    </div>
  );
}
