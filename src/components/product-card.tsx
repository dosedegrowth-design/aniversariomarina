import Link from "next/link";
import { priceFmt, pixPrice, type Product } from "@/lib/products";
import JerseyArt from "./jersey-art";

export default function ProductCard({ product }: { product: Product }) {
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <Link
      href={`/produto/${product.slug}`}
      className="card-lift block overflow-hidden rounded-2xl border border-green-line bg-green-mid/60"
    >
      <div
        className="relative aspect-square w-full"
        style={{
          background: `radial-gradient(circle at 50% 30%, ${product.primary}22, transparent 70%), linear-gradient(180deg, #14352A, #0B1F17)`,
        }}
      >
        <JerseyArt
          primary={product.primary}
          secondary={product.secondary}
          accent={product.accent}
          label="BRASIL"
          number={product.year.slice(-2)}
          className="absolute inset-0 h-full w-full p-6"
        />
        {product.badge && (
          <span
            className={`chip absolute left-2 top-2 ${
              product.badge === "Mais vendida"
                ? "bg-red-accent/90 text-cream"
                : "bg-gold/90 text-green-deep"
            }`}
          >
            {product.badge}
          </span>
        )}
      </div>

      <div className="p-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
          {product.edition}
        </p>
        <h3 className="mt-1 font-display text-xl leading-tight tracking-wide text-cream">
          {product.name}
        </h3>

        <div className="mt-3 flex items-end justify-between gap-2">
          <div>
            {product.originalPrice && (
              <div className="flex items-center gap-1.5">
                <p className="text-xs text-cream/50 line-through">
                  {priceFmt(product.originalPrice)}
                </p>
                {discount > 0 && (
                  <span className="rounded-md bg-red-accent px-1 py-0.5 text-[9px] font-bold uppercase tracking-wide text-cream">
                    -{discount}%
                  </span>
                )}
              </div>
            )}
            <p className="font-display text-2xl leading-none text-cream text-shadow-gold">
              {priceFmt(product.price)}
            </p>
            <p className="mt-1 text-[11px] text-gold-soft">
              {priceFmt(pixPrice(product.price))} no PIX
            </p>
          </div>
          <span className="rounded-full bg-gold px-3 py-1.5 text-xs font-bold text-green-deep active:scale-95">
            Ver →
          </span>
        </div>
      </div>
    </Link>
  );
}
