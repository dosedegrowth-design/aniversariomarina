"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { COUPON_CODE } from "@/lib/products";

const STORAGE_KEY = "vestecopa.discount.popup.v1";
const DELAY_MS = 10000;

export default function DiscountPopup() {
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(STORAGE_KEY)) return;
    const t = setTimeout(() => setOpen(true), DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
  };

  const grab = () => {
    if (!email.trim()) {
      toast.error("Digite seu e-mail pra liberar o cupom");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("E-mail inválido");
      return;
    }
    setRevealed(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COUPON_CODE);
      toast.success("Cupom copiado!", { description: COUPON_CODE });
    } catch {
      toast.error("Não foi possível copiar");
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center"
      onClick={close}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-t-3xl border border-gold/40 bg-gradient-to-br from-green-mid to-green-deep p-6 shadow-2xl sm:rounded-3xl"
      >
        <button
          aria-label="Fechar"
          onClick={close}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-green-line bg-green-deep text-cream/80 active:scale-95"
        >
          ✕
        </button>

        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold text-2xl font-display tracking-wider text-green-deep">
            10%
          </div>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
            Só hoje · primeira compra
          </p>
          <h2 className="mt-2 font-display text-4xl leading-tight tracking-wide text-cream">
            Garante seus
            <br />
            <span className="text-gold">10% OFF</span> agora.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-cream/80">
            Cupom válido em qualquer camisa. Frete grátis Brasil todo. Estoque
            limitado — pode acabar a qualquer hora.
          </p>
        </div>

        {!revealed ? (
          <div className="mt-5 space-y-3">
            <label className="block">
              <span className="block text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
                Seu e-mail pra liberar o cupom
              </span>
              <input
                type="email"
                inputMode="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && grab()}
                placeholder="seu@email.com"
                className="mt-1 w-full rounded-xl border border-green-line bg-green-deep px-4 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
              />
            </label>
            <button
              onClick={grab}
              className="w-full rounded-xl bg-gold py-4 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
            >
              Liberar meu cupom
            </button>
            <p className="text-center text-[10px] text-cream/45">
              Nada de spam. Só novidades e dropas exclusivas.
            </p>
            <button
              onClick={close}
              className="w-full py-2 text-center text-[11px] uppercase tracking-widest text-cream/55 underline"
            >
              não, prefiro pagar mais caro
            </button>
          </div>
        ) : (
          <div className="mt-5">
            <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
              Seu cupom
            </p>
            <div className="mt-2 flex items-center gap-2 rounded-xl border-2 border-dashed border-gold bg-green-deep p-4">
              <span className="flex-1 text-center font-display text-3xl tracking-[0.3em] text-gold">
                {COUPON_CODE}
              </span>
              <button
                onClick={copy}
                className="rounded-lg bg-gold px-3 py-2 text-xs font-bold uppercase text-green-deep active:scale-95"
              >
                Copiar
              </button>
            </div>
            <p className="mt-3 text-center text-xs text-cream/65">
              Use no checkout pra garantir os 10% off.
            </p>
            <button
              onClick={close}
              className="mt-4 w-full rounded-xl bg-gold py-4 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
            >
              Bora escolher minha camisa
            </button>
          </div>
        )}

        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-green-line/60 pt-4 text-center">
          {[
            { t: "Frete", s: "Grátis" },
            { t: "Troca", s: "7 dias" },
            { t: "Pgto", s: "PIX/12x" },
          ].map((b) => (
            <div key={b.t}>
              <p className="font-display text-sm text-gold">{b.t}</p>
              <p className="text-[10px] uppercase tracking-widest text-cream/55">
                {b.s}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
