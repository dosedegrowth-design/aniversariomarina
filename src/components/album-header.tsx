"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAlbumCart } from "@/lib/album-cart";

const NAV: { label: string; href: string; sub?: string }[] = [
  { label: "Início", href: "/album" },
  { label: "Todos os produtos", href: "/album#catalogo", sub: "6 itens" },
  { label: "Carrinho", href: "/album/carrinho" },
  { label: "Rastrear pedido", href: "/album/rastreio" },
  { label: "Trocas & devoluções", href: "/album/trocas" },
  { label: "Camisas Veste Copa", href: "/", sub: "Loja irmã" },
];

export default function AlbumHeader() {
  const { count } = useAlbumCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Ticker */}
      <div className="border-b border-green-line bg-gradient-to-r from-[#0B1F17] via-[#14352A] to-[#0B1F17]">
        <div className="overflow-hidden">
          <div className="animate-ticker flex whitespace-nowrap py-2 text-[11px] font-bold uppercase tracking-widest">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex shrink-0 items-center gap-4 px-2">
                <span className="text-br-yellow">★ Copa 2026 chegando</span>
                <span className="text-cream">✓ Frete grátis acima R$199</span>
                <span className="rounded-md bg-br-yellow px-2 py-0.5 text-green-deep">
                  ⚡ Cupom BEMVINDO -R$10
                </span>
                <span className="text-[#7BE0A7]">✓ Figurinhas oficiais Panini</span>
                <span className="text-[#FF2D2D]">🔥 Estoque limitado</span>
                <span className="text-cream">★ Brasil hexa</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-green-line bg-green-deep/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-md items-center justify-between px-5 py-3">
          <button
            aria-label="Abrir menu"
            onClick={() => setOpen(true)}
            className="-ml-2 rounded-lg p-2 text-cream/90 active:bg-green-mid"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 6h18M3 12h18M3 18h18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <Link href="/album" className="flex items-center gap-1.5">
            <span className="font-display text-2xl leading-none tracking-wider text-br-yellow">
              ÁLBUM
            </span>
            <span className="rounded-sm bg-br-yellow px-1.5 py-0.5 font-display text-xl leading-none tracking-wider text-green-deep">
              2026
            </span>
          </Link>

          <Link
            href="/album/carrinho"
            aria-label="Carrinho"
            className="relative -mr-2 rounded-lg p-2 text-cream/90 active:bg-green-mid"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6h15l-1.5 9h-12L6 6Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M6 6L4 3H2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="9" cy="20" r="1.5" fill="currentColor" />
              <circle cx="18" cy="20" r="1.5" fill="currentColor" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-br-yellow px-1 text-[10px] font-bold text-green-deep">
                {count}
              </span>
            )}
          </Link>
        </div>
      </header>

      {/* Drawer */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-50 transition ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          className={`absolute left-0 top-0 h-full w-[85%] max-w-[340px] overflow-y-auto border-r border-green-line bg-stadium shadow-2xl transition-transform ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-green-line p-5">
            <Link
              href="/album"
              onClick={() => setOpen(false)}
              className="flex items-center gap-1.5"
            >
              <span className="font-display text-2xl leading-none tracking-wider text-br-yellow">
                ÁLBUM
              </span>
              <span className="rounded-sm bg-br-yellow px-1.5 py-0.5 font-display text-xl leading-none tracking-wider text-green-deep">
                2026
              </span>
            </Link>
            <button
              aria-label="Fechar menu"
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-green-line bg-green-mid text-cream/80 active:scale-95"
            >
              ✕
            </button>
          </div>

          <nav className="p-2">
            <ul>
              {NAV.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3.5 text-cream active:bg-green-mid"
                  >
                    <span>
                      <span className="font-display text-lg tracking-wide">
                        {l.label}
                      </span>
                      {l.sub && (
                        <span className="ml-2 text-[10px] uppercase tracking-widest text-br-yellow/80">
                          {l.sub}
                        </span>
                      )}
                    </span>
                    <span className="text-br-yellow">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mx-2 mt-2 rounded-2xl border border-br-yellow/40 bg-gradient-to-br from-green-mid to-green-deep p-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
              Cupom de boas-vindas
            </p>
            <p className="mt-1 font-display text-2xl tracking-[0.2em] text-br-yellow">
              BEMVINDO
            </p>
            <p className="mt-1 text-xs text-cream/75">
              R$ 10 OFF em pedidos acima de R$ 199
            </p>
          </div>

          <div className="p-5 text-xs text-cream/55">
            © Álbum 2026 · entrega em 5 a 10 dias úteis
          </div>
        </aside>
      </div>
    </>
  );
}
