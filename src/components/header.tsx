"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";

const NAV_LINKS: { label: string; href: string; sub?: string }[] = [
  { label: "Início", href: "/" },
  { label: "Todas as camisas", href: "/#catalogo", sub: "5 modelos" },
  { label: "Camisas Atuais", href: "/#catalogo", sub: "2026/27" },
  { label: "Coleção Retrô", href: "/#catalogo", sub: "1994 · 2002" },
  { label: "Edição Especial", href: "/#catalogo", sub: "Numerada" },
  { label: "Carrinho", href: "/carrinho" },
  { label: "Rastrear pedido", href: "/rastreio" },
  { label: "Trocas & devoluções", href: "/trocas" },
  { label: "Fale com a gente", href: "/contato" },
];

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Ticker */}
      <div className="border-b border-green-line bg-gradient-to-r from-[#0B1F17] via-[#14352A] to-[#0B1F17] backdrop-blur">
        <div className="overflow-hidden">
          <div className="animate-ticker flex whitespace-nowrap py-2 text-[11px] font-bold uppercase tracking-widest">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex shrink-0 items-center gap-4 px-2">
                <span className="text-gold">★ Frete grátis Brasil</span>
                <span className="text-cream">
                  ✓ Entrega em <span className="text-gold-soft">7 a 10 dias</span>
                </span>
                <span className="text-[#FF2D2D]">⚡ PIX -10% off</span>
                <span className="text-cream">↺ 7 dias pra trocar</span>
                <span className="text-gold">★ Edições numeradas</span>
                <span className="text-[#7BE0A7]">✓ Autenticidade garantida</span>
                <span className="rounded-md bg-gold px-2 py-0.5 text-green-deep">
                  ⚡ Cupom VESTE10
                </span>
                <span className="text-[#FF2D2D]">🔥 Estoque limitado</span>
                <span className="text-cream">★ Veste a história</span>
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
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          <Link href="/" className="flex items-center gap-2">
            <span className="font-display text-2xl leading-none tracking-wider text-gold">
              VESTE
            </span>
            <span className="rounded-sm bg-red-accent px-1.5 py-0.5 font-display text-xl leading-none tracking-wider text-cream shadow-[0_0_12px_rgba(185,28,28,0.4)]">
              COPA
            </span>
          </Link>

          <Link
            href="/carrinho"
            aria-label="Carrinho"
            className="relative -mr-2 rounded-lg p-2 text-cream/90 active:bg-green-mid"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M6 6h15l-1.5 9h-12L6 6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M6 6L4 3H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="9" cy="20" r="1.5" fill="currentColor" />
              <circle cx="18" cy="20" r="1.5" fill="currentColor" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-green-deep">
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
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2"
            >
              <span className="font-display text-2xl leading-none tracking-wider text-gold">
                VESTE
              </span>
              <span className="rounded-sm bg-red-accent px-1.5 py-0.5 font-display text-xl leading-none tracking-wider text-cream">
                COPA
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
              {NAV_LINKS.map((l) => (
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
                        <span className="ml-2 text-[10px] uppercase tracking-widest text-gold-soft">
                          {l.sub}
                        </span>
                      )}
                    </span>
                    <span className="text-gold">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mx-2 mt-2 rounded-2xl border border-gold/40 bg-gradient-to-br from-green-mid to-green-deep p-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
              Cupom de boas-vindas
            </p>
            <p className="mt-1 font-display text-2xl tracking-[0.2em] text-gold">
              VESTE10
            </p>
            <p className="mt-1 text-xs text-cream/75">
              10% OFF na primeira compra · use no checkout
            </p>
          </div>

          <div className="p-5 text-xs text-cream/55">
            © Veste Copa · entrega em 7 a 10 dias úteis
          </div>
        </aside>
      </div>
    </>
  );
}
