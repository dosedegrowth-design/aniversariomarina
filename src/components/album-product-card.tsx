import Link from "next/link";
import { type Product, priceFmt, pixPrice } from "@/lib/album-products";

export default function AlbumProductCard({ product }: { product: Product }) {
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <Link
      href={`/album/produto/${product.slug}`}
      className="card-lift block overflow-hidden rounded-2xl border border-green-line bg-green-mid/60"
    >
      <div
        className={`relative aspect-square w-full bg-gradient-to-br ${product.bg}`}
      >
        <div className="absolute inset-0 flex items-center justify-center text-[100px] drop-shadow-lg">
          {product.emoji}
        </div>
        {product.badge && (
          <span
            className={`chip absolute left-2 top-2 ${
              product.hot
                ? "bg-[#FF3D7F]/90 text-white"
                : "bg-br-yellow/90 text-green-deep"
            }`}
          >
            {product.badge}
          </span>
        )}
      </div>

      <div className="p-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-br-yellow">
          {product.tag}
        </p>
        <h3 className="mt-1 font-display text-lg leading-tight tracking-wide text-cream">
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
            <p className="mt-1 text-[11px] text-br-yellow">
              {priceFmt(pixPrice(product.price))} no PIX
            </p>
          </div>
          <span className="rounded-full bg-br-yellow px-3 py-1.5 text-xs font-bold text-green-deep active:scale-95">
            Ver →
          </span>
        </div>
      </div>
    </Link>
  );
}
